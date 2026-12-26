jest.mock('@/lib/db/notion/getPostBlocks', () => ({
  fetchNotionPageBlocks: jest.fn()
}))
jest.mock('@/lib/plugins/mailEncrypt', () => ({
  encryptEmail: jest.fn(value => value)
}))
jest.mock('notion-utils', () => ({
  getDateValue: jest.fn(),
  getTextContent: jest.fn(value => value?.[0]?.[0] || '')
}))

import { parseConfigFromPage } from '@/lib/db/notion/getNotionConfig'

describe('parseConfigFromPage', () => {
  it.each([
    ['collection_view', 'AUTHOR', 'Example Author', { AUTHOR: 'Example Author' }],
    ['collection_view_page', 'AUTHOR', 'Example Author', { AUTHOR: 'Example Author' }],
    ['collection_view', 'COZE_TOKEN', 'private-marker', {}],
    [
      'collection_view_page',
      'INLINE_CONFIG',
      JSON.stringify({
        COZE_TOKEN: 'private-marker',
        COZE_BOT_ID: 'bot',
        COZE_TITLE: 'Help',
        widgets: [{ COZE_TOKEN: 'private-marker', enabled: true }]
      }),
      { COZE_BOT_ID: 'bot', COZE_TITLE: 'Help', widgets: [{ enabled: true }] }
    ]
  ])(
    'reads only public settings from a %s database block (%s)',
    (type, name, value, expected) => {
      const recordMap = {
        block: {
          table: {
            value: {
              id: 'table',
              type,
              collection_id: 'collection',
              view_ids: ['view']
            }
          },
          row: {
            value: {
              id: 'row',
              properties: {
                key: [[name]],
                value: [[value]],
                enable: [['Yes']]
              }
            }
          }
        },
        collection: {
          collection: {
            value: {
              schema: {
                key: { name: '配置名', type: 'title' },
                value: { name: '配置值', type: 'text' },
                enable: { name: '启用', type: 'text' }
              }
            }
          }
        },
        collection_query: {
          collection: {
            view: {
              blockIds: ['row']
            }
          }
        },
        collection_view: {}
      }

      expect(parseConfigFromPage(recordMap, ['table'])).toEqual(expected)
    }
  )
})
