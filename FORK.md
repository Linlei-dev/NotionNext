# Leo’s Blog 的 NotionNext Fork

这个 Fork 由 [stone3（@Linlei-dev）](https://github.com/Linlei-dev) 维护，用于发布个人博客 [Leo’s Blog](https://leolin66.top/)。

[NotionNext](https://github.com/notionnext-org/NotionNext) 由 [tangly1024](https://github.com/tangly1024) 发起，现由 [notionnext-org](https://github.com/notionnext-org) 和社区共同维护。本仓库沿用原项目的 [MIT 许可证](./LICENSE)。

## 站点定制

[`main`](https://github.com/Linlei-dev/NotionNext/tree/main) 用于同步上游更新，保留博客的[站点配置](./blog.config.js)和[图标](./public/favicon.ico)。我选用了 [Heo 主题](./themes/heo/config.js)，定制了[首页文案](https://github.com/Linlei-dev/NotionNext/commit/580f47ab19d7dd65c4a2842b9cb2daa4ed622223)，并让首页优先推荐最近修订的文章。

## 部署分支的改动

Vercel 从 [`deploy`](https://github.com/Linlei-dev/NotionNext/tree/deploy) 分支发布博客。以下改动仅在该分支上维护。

| 维护项 | 我的改动 | 提交 |
| --- | --- | --- |
| 主题与构建 | 复用已注册的主题清单，移除构建时的目录扫描，优化 Clerk 服务端导入，并将 Node.js 版本固定为 22.x。 | [`a500a2ee`](https://github.com/Linlei-dev/NotionNext/commit/a500a2eed6d5468898bb4b27a0ed88de34dba35a) |
| Coze 配置 | 恢复上游组件，在服务端过滤 Notion 配置和旧缓存中的 Coze 凭据，并补充回归测试。 | [`0e7af854`](https://github.com/Linlei-dev/NotionNext/commit/0e7af8545b499e6e7192aa972734a24469f2010a) |
| Twikoo 评论 | 将博客加载的 Twikoo 客户端从 1.6.44 升级到 2.0.22。评论服务端单独部署。 | [`f0b4ceec`](https://github.com/Linlei-dev/NotionNext/commit/f0b4ceec7212d9ce16e4802ee210a2a83599c1b2) |

## 与上游协作

为减少同步冲突，个人维护记录集中在本页，README 只保留入口。向上游贡献通用改动时，我会基于上游 `main` 新建分支，按[贡献指南](./CONTRIBUTING.zh-CN.md)单独提交，避免带入博客的个人配置。
