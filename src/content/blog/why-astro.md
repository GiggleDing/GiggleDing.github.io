---
title: 为什么用 Astro 搭个人网站
description: 从一个 HTML 文件到组件化的 Astro 项目：聊聊这次改版的几个理由。
pubDate: 2026-12-12
tags: ['技术', 'Astro']
---

最初这个网站只是一个单独的 `index.html` 文件，所有内容挤在一起。能看，但每改一句话都要在几百行里翻找。

## 换成框架之后

用 [Astro](https://astro.build/) 重写之后，页面被拆成了一个个组件：

```text
src/
├── components/   # Header、Hero、About、Projects……
├── content/blog/ # 这里的每一篇 Markdown 文章
├── data/site.ts  # 站点信息、导航
└── pages/        # 首页、文章列表、文章详情、404
```

好处很直接：

1. **改内容不用碰结构**——个人介绍在 `site.ts` 和对应组件里，文章只是普通的 `.md` 文件；
2. **默认零 JS**——Astro 会把页面提前生成成纯静态 HTML，打开就是快；
3. **一套风格到处用**——文章页和首页共用同一套配色、字体和导航。

## 关于写作

写文章不需要打开任何后台，只要在 `src/content/blog/` 里新建一个 `.md` 文件，开头写上标题和日期：

```yaml
---
title: 文章标题
description: 一句话摘要
pubDate: 2026-12-12
tags: ['随笔']
---
```

剩下的交给构建流程。当然，也可以直接点文章右上角的 **编辑**，在浏览器里改——改完保存，网站会自动重新生成。

简单、安静、够用。这大概就是我喜欢它的原因。