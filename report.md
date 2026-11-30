# X 上自称用 Claude Opus 5.6 灰度版做出的作品

更新至 **2026-11-30 11:32（北京时间）**。增量窗口为 **11 月 25 日 18:50 之后**，日期按原帖发布时间换算。窗口前漏掉的作品单列，不算作窗口内新发。

## 结论

**本轮收录 36 条窗口内新作品，补录 10 条更早原帖。** 上一版的 20 条里有 4 条出现 X 与公开仓库归因不一致，移入存疑。正文合计 **62 条**（原有 16 条＋补录 10 条＋窗口内 36 条）。此前 41 条 Opus 5.5 案例仍单独放在附录。

- **传播最广的新作品是一份可以动手操作的互动演示。** @fluxxrider 的《The Last Boring Slide》在 TikHub 快照中获 4.1 万赞、约 1,265 万浏览。另一份互动演示《We Taught Sand to Talk》沿用了类似发帖措辞，但作者给出了不同的作品和提示词。游戏也不再空白，新找到可打开的《PERIAPSIS》及更早的 Minecraft Clone 原作者串。
- **可核验作品，不等于可核验模型。** Anthropic 新闻室、模型目录和平台发布记录未见 Opus 5.6 的公开发布或模型 ID。能确认的最新正式 Opus 仍是 9 月 22 日发布的 5.5（`claude-opus-5-5`）。这不排除内部测试。 [Anthropic 新闻室](https://www.anthropic.com/news) · [模型目录](https://platform.claude.com/docs/en/models/overview) · [平台发布记录](https://platform.claude.com/docs/en/release-notes/overview) · [5.5 发布公告](https://www.anthropic.com/claude-opus-5-5)
- **没有证据支持「新版普遍更快」。** 同一作者有 26／13 分钟的客机对照和 47／14 分钟的夜车对照，自称 5.6 的版本反而更慢。还有 17／47 分钟的救援直升机个案。都是作者自报，提示词、运行条件和模型身份没有系统控制。 [客机对照](https://x.com/pr0mptcat/status/2126790233543123361) · [夜车对照](https://x.com/pr0mptcat/status/2127084673738133825) · [直升机原帖](https://x.com/pr0mptcat/status/2125301257439170740)

## 两路怎么交叉核对

| 路径 | 做了什么 | 能证明什么 |
| --- | --- | --- |
| TikHub | X 搜索精确词 `"Opus 5.6"` 的 Top、Latest、Media 各取一页，窗口内按帖 ID 去重剩 22 条，其中 5 条进入正文。再用单帖接口查网页路线找到的原帖。测试的后续游标与扩展搜索多为 400，Web V2 查询返回 403。 | 提供原文、帖 ID、时间、媒体关系和赞／转／浏览快照。22 条只是成功返回的搜索样本，不是 X 上的总量。 |
| 公开网页 | 搜索索引、作者页、引用和回复用于找候选。对正文新增原帖，用 X 官方公开嵌入数据或可读镜像与 TikHub 详情按帖 ID、作者、时间、附件核对。另打开作者 Artifact、试玩站与 GitHub，查看作品或归因。 | 能区分原作者、重复上传和同帖不同作品。作品页和源码可支持成品或作者说法，但两路都不是 Anthropic 的后端日志。 |

《The Last Boring Slide》两路都找到了原帖。埃菲尔铁塔施工片由 TikHub 搜索先找到，再通过 X 原帖核对。网页路线先找到了《PERIAPSIS》和《DYNAMO》，随后用 TikHub 详情补齐原帖与指标。互动数据用 TikHub 详情快照，三项依次为**赞／转／浏览**，不与上一轮快照强行比涨幅。收录要求原作者展示成品并点名 5.6，单一型号的明确猜测会标出，多型号猜测、只说 Next、改标题转载、单纯跑分以及无作品的预告不计。 [TikHub 搜索接口](https://docs.tikhub.io/215701673e0) · [X 公开嵌入示例](https://cdn.syndication.twimg.com/tweet-result?id=2125622238481371372&lang=en&token=1)

## 本轮新增（36 条）

视频／3D 30 条、网页／交互演示 2 条、游戏／可玩原型 2 条、静态视觉 2 条。以下仍是创作者的模型归因，按类别、再按本次快照赞数排序。

### 视频／3D（30 条）

- [递归自我改进（RSI）科普短片](https://x.com/fluxxrider/status/2125639426416202093) · @fluxxrider · 11-26 01:15 · 3,489 / 140 / 312,201。作者在回复给出提示词，称一次生成，出片约一小时，部分场景另用本机显卡渲染。
- [《海贼王》纯代码动画](https://x.com/chetaslua/status/2125590864043082001) · @chetaslua · 11-25 22:02 · 1,051 / 43 / 178,640。作者称歌曲和画面都是代码。原帖误写《一拳超人》，作者回复及仓库均确认为《海贼王》。 · [作者更正](https://x.com/chetaslua/status/2125595392276607315) · [作者仓库](https://github.com/ChetasLua/don-film)
- [雪地铲雪车 Three.js 对照](https://x.com/pr0mptcat/status/2126671870447817084) · @pr0mptcat · 11-28 21:37 · 665 / 28 / 68,246。作者报自称 5.6 版 37 分钟、GPT-6.2 Astra 版 20 分钟。
- [让模型自己展示动画能力](https://x.com/fluxxrider/status/2125591947649876297) · @fluxxrider · 11-25 22:06 · 480 / 13 / 54,937。作者贴出所生成的代码动效，没有另指同一作者的演示文稿。
- [Blender 做的「人在模拟中使用 Claude」短片](https://x.com/ChrisGPT/status/2126435377409921507) · @ChrisGPT · 11-28 05:57 · 411 / 12 / 20,407。作者称全部用代码、没有手点 Blender，片内有两个玩法演示，不当成可试玩游戏。
- [夜间跑道客机对照](https://x.com/pr0mptcat/status/2126790233543123361) · @pr0mptcat · 11-29 05:28 · 353 / 11 / 32,422。作者报自称 5.6 版 26 分钟、5.5 版 13 分钟。11 月 30 日出现的转传不重复计数。
- [《编辑现实》纯代码短片](https://x.com/pankajkumar_dev/status/2125578816529805529) · @pankajkumar_dev · 11-25 21:14 · 273 / 12 / 44,970。作者让模型做一段编辑现实的影像，原帖展示转场和运镜。
- [巨型机械角色 Three.js 动画](https://x.com/RezAIT00/status/2125651441322733608) · @RezAIT00 · 11-26 02:02 · 266 / 14 / 13,918。同一作品的无色稿和上色稿，作者称没有外部素材，合计一项。
- [Blender 青铜头盔对照](https://x.com/N1njaCodex/status/2126806687852150815) · @N1njaCodex · 11-29 06:33 · 255 / 15 / 69,785。作者展示同参考下的两种材质效果，报自称 5.6 版 46 分钟、GPT-6.2 Astra 版 32 分钟，与尖刺头盔不是同一参考。
- [夕阳水面上的机械与怪兽动画](https://x.com/LeeLinAI123/status/2125768540800311688) · @LeeLinAI123 · 11-26 09:48 · 163 / 7 / 10,295。作者称以 Python 逐帧绘制，没有图像或视频生成模型。
- [夜空飞行画面对照](https://x.com/pr0mptcat/status/2126328315602452812) · @pr0mptcat · 11-27 22:52 · 157 / 19 / 24,212。作者报自称 5.6 单跑 45 分钟，Fable 5.2 加 GPT-6.2 Astra 为 83 分钟，分工不同，不能当公平测速。
- [冻雨夜路撒盐车对照](https://x.com/pr0mptcat/status/2127084673738133825) · @pr0mptcat · 11-30 00:58 · 151 / 13 / 18,339。作者报自称 5.6 版 47 分钟、5.5 版 14 分钟。转传以此帖为准。
- [《DYNAMO》50 秒手绘风动画](https://x.com/anstapnever/status/2126775685859721314) · @anstapnever · 11-29 04:30 · 135 / 8 / 13,212。作者称用多个代理逐帧生成，公开仓库有源码和正片，和存疑的《BLACKOUT》不同。 · [作者仓库](https://github.com/anstapnever/dynamo)
- [日本安宅船](https://x.com/vib3coded/status/2125766986344862095) · @vib3coded · 11-26 09:41 · 128 / 10 / 10,436。与自称 5.5 的版本用同一提示词，作者同时保留「如果这真是 5.6」的限定。
- [Blender 办公室漫游](https://x.com/exploraX_/status/2126661030931505641) · @exploraX_ · 11-28 20:54 · 119 / 12 / 7,131。作者称用一条提示词约一小时完成布局、家具和场景，提示词放在回复。
- [DeLorean 跑车的 Blender 对照](https://x.com/noclipepe/status/2126381294569292123) · @noclipepe · 11-28 02:23 · 106 / 6 / 15,276。作者称模型写 Python 驱动 Blender、未手动操作或使用现成 3D 资产，5.6 路由版 21 分钟，另有方法模板。 · [作者的 Blender 工作流](https://github.com/noclipepe/blender-ai-autopilot)
- [Blender 大型货机同提示词对照](https://x.com/andreysuperior/status/2127073670430445753) · @andreysuperior · 11-30 00:14 · 81 / 1 / 4,023。作者称获取早期访问，报自称 5.6 版 44 分钟，Fable 5.2 版 75 分钟且额外迭代 11 轮。
- [Blender 武士建模对照](https://x.com/andreysuperior/status/2126689636147765736) · @andreysuperior · 11-28 22:48 · 79 / 1 / 5,391。同提示词和参考，作者报自称 5.6 版 60 分钟、15.90 美元，Fable 5.2 版 115 分钟、33.97 美元。
- [苍鹭指挥贝多芬《田园》](https://x.com/LeeLinAI123/status/2125747485029306424) · @LeeLinAI123 · 11-26 08:24 · 70 / 6 / 8,854。作者称使用 Python，让闪电配合节拍。虽引用前作，原帖附的是不同视频。
- [Blender 深红角斗士头盔对照](https://x.com/N1njaCodex/status/2127007209557045563) · @N1njaCodex · 11-29 19:50 · 68 / 14 / 4,790。另一组参考和成品，作者报自称 5.6 版 52 分钟、GPT-6.2 Astra 版 29 分钟。
- [JavaScript 逐帧绘制短片](https://x.com/LeeLinAI123/status/2125995142842593766) · @LeeLinAI123 · 11-27 00:48 · 65 / 2 / 3,663。作者称没有使用图像或视频生成模型。原帖附新的独立视频。
- [儿童画变成跳动的毛绒老鼠](https://x.com/N1njaCodex/status/2126477464712904994) · @N1njaCodex · 11-28 08:45 · 51 / 6 / 2,275。作者称用儿童画作参考，15 分钟生成演示，保留大眼睛和手绘尾巴。
- [Three.js 可翻页立体书](https://x.com/noclipepe/status/2126609502170485147) · @noclipepe · 11-28 17:29 · 41 / 0 / 3,028。使用同一提示词且不加载现成资产，作者报自称 5.6 版 49 分钟，GPT-6.2 Astra 版 21 分钟。
- [儿童画变成长颈毛绒狮子](https://x.com/N1njaCodex/status/2126658066963927525) · @N1njaCodex · 11-28 20:42 · 35 / 8 / 1,504。作者展示另一张儿童画及相应的 3D 成品，报 15 分钟。
- [Blender 防毒面具雕刻对照](https://x.com/noclipepe/status/2126253248155705814) · @noclipepe · 11-27 17:54 · 34 / 1 / 5,332。两版使用同一参考和提示词，两段展示附在同一原帖。
- [深海教堂与黄铜潜艇](https://x.com/LeeLinAI123/status/2125709018320769326) · @LeeLinAI123 · 11-26 05:51 · 29 / 1 / 4,265。作者称 Python 和 Blender 生成画面，没有用图像或视频模型。
- [Blender 白色尖刺头盔对照](https://x.com/N1njaCodex/status/2127134354958668129) · @N1njaCodex · 11-30 04:15 · 28 / 11 / 3,042。作者称给两模型同一参考，报自称 5.6 版 43 分钟、GPT-6.2 Astra 版 29 分钟。
- [Vox 风格地图解说动画](https://x.com/anstapnever/status/2125697347749589023) · @anstapnever · 11-26 05:05 · 21 / 1 / 1,341。作者称一条提示词加旁白完成，原帖分享做法。
- [埃菲尔铁塔施工过程](https://x.com/qingzhoucloud/status/2125935039338955119) · @qingzhoucloud · 11-26 20:49 · 10 / 1 / 1,062。中文原帖展示零外部资产、零贴图的单页 HTML 逐帧回放。
- [纯代码演唱《Daisy Bell》](https://x.com/Herolias/status/2125571095298453797) · @Herolias · 11-25 20:43 · 4 / 2 / 1,058。作者称用 Python 合成歌声，视频与声音都由代码生成。与 ChetasLua 的同曲作品不是同一条。

### 网页／交互演示（2 条）

- [《The Last Boring Slide》互动演示](https://x.com/fluxxrider/status/2125622238481371372) · @fluxxrider · 11-26 00:06 · 41,343 / 3,225 / 12,648,228。围绕「让演示文稿自我更新」设计的互动网页，作者在回复补了提示词及 xhigh 路由自述。 · [作者的 Claude Artifact](https://claude.ai/artifact/Cy2d8Vn63CnzCtonA1LSah) · [作者提示词](https://x.com/fluxxrider/status/2125701190872915996)
- [《We Taught Sand to Talk》互动演示](https://x.com/jayypatel18/status/2126678246100234372) · @jayypatel18 · 11-28 22:03 · 973 / 40 / 170,304。从沙粒讲到 AI 芯片，共 12 个互动段落。措辞沿用热门演示帖的句式，但 Artifact ID 不同，作者在回复贴了自己的单页 HTML 提示词。提示词里出现 5.5 字样，本轮未获得可验的后台模型 ID。 · [作者的 Claude Artifact](https://claude.ai/artifact/U41NU2bGjKBgmzNKGwGdsm?sk=hNrA73x5P48krtD8FCX3WA&v=5) · [作者提示词](https://x.com/jayypatel18/status/2126678247375307243)

### 游戏／可玩原型（2 条）

- [《PERIAPSIS》轨道重力解谜](https://x.com/gosrum/status/2125982268414136472) · @gosrum · 11-26 23:57 · 453 / 51 / 145,325。作者说是「疑似 Opus 5.6」，不是明确识别出的版本。公开站点有 12 关。 · [试玩](https://periapsis.robustonian.com/)
- [Three.js 特斯拉座舱泊车原型](https://x.com/sshayahmet/status/2125650902321344775) · @sshayahmet · 11-26 02:00 · 5 / 0 / 1,525。作者称其账号被路由，展示可在座舱里选车位的玩法。原帖有视频，未核实公开试玩，回复提到 5.5 xhigh 做规划、High 做构建。

### 静态视觉（2 条）

- [天空景色对照](https://x.com/blueemi99/status/2125710068133794178) · @blueemi99 · 11-26 05:55 · 250 / 2 / 9,037。同帖展示作者标为 5.5／5.6 的两张画面。耗时没有控制变量，不作为速度证据。
- [纯代码像素画组](https://x.com/blueemi99/status/2125620073448575345) · @blueemi99 · 11-25 23:58 · 196 / 1 / 5,371。同一原帖直接附四幅图，作为一组作品收录。

## 上一轮窗口补漏（10 条）

这些原帖发布时间不晚于 11 月 25 日 18:50。

- [风雨中的海上救援直升机](https://x.com/pr0mptcat/status/2125301257439170740) · @pr0mptcat · 11-25 02:51 · 642 / 32 / 70,868。作者称同任务 17／47 分钟。提示词为单页 HTML、WebGL2 与 Web Audio。晚些时候 @Klonzu 的上传是同一片，未另计。
- [纯 Three.js 第一人称射击游戏](https://x.com/RezAIT00/status/2125368341002924390) · @RezAIT00 · 11-25 07:17 · 419 / 15 / 35,015。作者报约三小时，原帖有演示，未核实公开试玩。
- [3D 挖掘机模拟器](https://x.com/lucian__03/status/2125410894939111807) · @lucian__03 · 11-25 10:07 · 240 / 16 / 27,613。两版同一提示词，不用外部模型、图像或贴图，单 HTML。
- [跨历史文化动画](https://x.com/ishuagra02/status/2125345032697999523) · @ishuagra02 · 11-25 05:45 · 219 / 13 / 15,602。作者称被路由，在回复说明按帧生成的 JavaScript 和 xHigh 设置。 · [可读原帖与回复](https://teapawt.net/ishuagra02/status/2125345032697999523)
- [公版歌曲纯代码动效](https://x.com/notjazii/status/2125517704031621562) · @notjazii · 11-25 17:11 · 177 / 8 / 21,173。作者让模型自选公版歌曲，用单 HTML 重做，与之后草地场景不是同一作品。
- [20 词提示的塔防游戏](https://x.com/Mr_Salio/status/2125222399809409109) · @Mr_Salio · 11-24 21:37 · 138 / 11 / 6,694。作者称一次生成可玩版本，公开原帖展示预告片，未核实试玩。
- [机械表拆装动画](https://x.com/lucian__03/status/2125364841858953393) · @lucian__03 · 11-25 07:04 · 51 / 3 / 3,542。作者给出齿轮、发条和拆解再组装的演示。
- [章鱼细节演示](https://x.com/RJasonHA/status/2125214401343128023) · @RJasonHA · 11-24 21:06 · 23 / 2 / 3,958。作者明确说是自己的 5.6 灰度实测，原帖带视频。
- [写实 3D 龙](https://x.com/Herolias/status/2125323535224815793) · @Herolias · 11-25 04:19 · 12 / 0 / 2,620。首帖为静态展示，窗口内追加的动画算同一件作品。 · [作者的动画后续](https://x.com/Herolias/status/2125559502317461706)
- [Minecraft Clone 网页原型](https://x.com/Herolias/status/2125203763581370459) · @Herolias · 11-24 20:23 · 8 / 1 / 2,337。已定位原作者测试串。较热的后续视频由另一个账号转述，未另计。 · [原作者作品回复](https://x.com/Herolias/status/2125203950232363354) · [作者的 Claude Artifact](https://claude.ai/artifact/2ZVNzZYcZ1bUUC1AY8zS3J)

## 11 月 25 日版保留条目（16 条）

旧条目的互动数据保留 11 月 25 日快照。四条存在归因冲突的作品已从这里移出。

### 一、视频 / 3D

- [灰度测试对照演示：作者称相对 Opus 5.5 有明显跃升，并写明对比和检测提示词在回复中。这是 11 月 24 日这波灰度讨论的源头帖之一](https://x.com/synthwavedd/status/2125018875217547382)，作者 leo 🐾 @synthwavedd，赞 2967 / 转 108 / 浏览 430662，2026-11-24（北京时间）
- [让自称的 Opus 5.6 做可交互海盗船航海三维场景，纯代码、无外部素材](https://x.com/notjazii/status/2125249122685129131)，作者 J A Z I I @notjazii，赞 1482 / 转 86 / 浏览 124189，2026-11-24（北京时间）
- [鹈鹕骑车三维短片，作者称被路由到新模型后效果明显强于 5.5](https://x.com/notjazii/status/2125235869716287677)，作者 J A Z I I @notjazii，赞 605 / 转 15 / 浏览 76054，2026-11-24（北京时间）
- [同一讨论线程里，作者又称做了自己见过最夸张的鹈鹕 SVG（接在灰度对照帖的回复中）](https://x.com/synthwavedd/status/2125023277441810892)，作者 leo 🐾 @synthwavedd，赞 316 / 转 7 / 浏览 39975，2026-11-24（北京时间）
- [用 Python 逐帧绘制的动画，未使用图像或视频生成模型](https://x.com/LeeLinAI123/status/2125403314221142191)，作者 Lee Lin | AI @LeeLinAI123，赞 306 / 转 12 / 浏览 11145，2026-11-25（北京时间）
- [同一提示词、xhigh 模式下的东京场景 one-shot：对比自称 Opus 5.6(next) 与 Opus 5.5](https://x.com/RezAIT00/status/2125069082093359527)，作者 Rez @RezAIT00，赞 146 / 转 6 / 浏览 18956，2026-11-24（北京时间）
- [用 Three.js 做的 M1 Abrams 坦克对照：先用 Opus 5.5 做过一版，再用自称的 Opus 5.6 跑同一提示词](https://x.com/vib3coded/status/2125313222488252689)，作者 Vib3Coded @vib3coded，赞 141 / 转 15 / 浏览 7988，2026-11-25（北京时间）
- [one-shot 灰度测试：让模型自选有把握的题材，做成一台真实书法机器的视频，作者称未再修改](https://x.com/lemomo_ai/status/2125250592243155013)，作者 Lemomo @lemomo_ai，赞 111 / 转 8 / 浏览 12402，2026-11-24（北京时间）
- [自称被从 Opus 5.5 路由到 5.6 后画出的鹈鹕 SVG，作者称是见过最逼真的一版](https://x.com/blueemi99/status/2125232783631216905)，作者 bluedev @blueemi99，赞 51 / 转 0 / 浏览 3923，2026-11-24（北京时间）
- [30 秒呈现纽约 400 年变迁，约 15.8 万个立方体点亮；作者写明纯代码、无视频模型](https://x.com/LeeLinAI123/status/2125362983278682164)，作者 Lee Lin | AI @LeeLinAI123，赞 17 / 转 1 / 浏览 791，2026-11-25（北京时间）
- [霸王龙手办级细节对照测试，作者感觉自称的 Opus 5.6 在细节上好于 5.5](https://x.com/RJasonHA/status/2125476206615351408)，作者 Fries @RJasonHA，赞 9 / 转 0 / 浏览 792，2026-11-25（北京时间）
- [同一提示词的动画对照，作者称 Opus 5.6 效果已接近可直接出动画片](https://x.com/ai_funss/status/2125267084959695292)，作者 AI Fun @ai_funss，赞 6 / 转 0 / 浏览 1071，2026-11-25（北京时间）
- [xhigh、零外部资产，用 Three.js 纯代码手搓跑车：左为自称灰度中的 Opus 5.6（约 30 分钟），右为 Opus 5.5（约 50 分钟）](https://x.com/cfenghub/status/2125189939100872886)，作者 CF长风 @cfenghub，赞 2 / 转 1 / 浏览 544，2026-11-24（北京时间）

### 二、网页

- [用自称被路由的 Opus 5.6 与 Opus 5.5 各做一份创意前端开发者网站（不允许使用 skills），作者称 5.6 明显更强](https://x.com/notjazii/status/2125298800646602976)，作者 J A Z I I @notjazii，赞 69 / 转 2 / 浏览 3811，2026-11-25（北京时间）
- [作者称用即将到来的 / 灰度中的 Opus 5.6 one-shot 做了一个网站](https://x.com/fluxxrider/status/2125189502700597647)，作者 Nikita @fluxxrider，赞 3 / 转 0 / 浏览 175，2026-11-24（北京时间）

### 三、代理 / Agent 工作流

- [把工作流做成 Three.js「蚁群」可视化：橙蚁构建、白蚁审查、红灯返工；作者称不是 one-shot，改了 8 轮。互动很低，但正文是明确的第一人称作品](https://x.com/HadijafriAI/status/2125381249476821442)，作者 Hadi Jafri @HadijafriAI，赞 0 / 转 0 / 浏览 2，2026-11-25（北京时间）

## 存疑与排除（不计入正文）

### 上一版四条移出

@chetaslua 的下列原帖把作品归给 5.6，但同一项目的公开 GitHub 写了 5.5。未经签名的 Git 共作署名可能沿用客户端标签，也不是运行日志。它不证明一定用了 5.5，但不足以把相互冲突的归因当成单一版本的案例。

- [《The Tea Ride》原帖](https://x.com/chetaslua/status/2125253343480275008) · [项目提交](https://github.com/ChetasLua/the-tea-ride/commit/84912273179ebe54d8a4746a3e83845cfaf4e4d8)。提交共作署名是 Opus 5.5。
- [《The Last Page》原帖](https://x.com/chetaslua/status/2125226204764733481) · [项目提交](https://github.com/ChetasLua/the-last-page/commit/c41fef30b607a2498ee325f9549729d9a8e940c0) · [制作提示词](https://github.com/ChetasLua/the-last-page/blob/c41fef30b607a2498ee325f9549729d9a8e940c0/PROMPT.md#2-mid-run)。提交署名 5.5，公开提示词要求片尾改写成 Opus 5.6，作者作为证据附的截图显示的是 `Opus 5.5 Extra` 前端标签。另有更早同主题版本，不视作相同视频。 [作者的路由说明与截图](https://x.com/chetaslua/status/2125226218362663193) · [更早版本](https://x.com/chetaslua/status/2117224839010459987)
- [《Noroi / Iwai》原帖](https://x.com/chetaslua/status/2125331978891461023) · [项目提交](https://github.com/ChetasLua/noroi-iwai/commit/5a23e30b257eaa0b9842534ef11d20ce612be413)。提交共作署名是 Opus 5.5。
- [《bide / Danny Boy》原帖](https://x.com/chetaslua/status/2125288009990103316) · [项目 README](https://github.com/ChetasLua/bide/blob/d581a308b9ff88f1ce58b03de5167c1c658ad671/README.md#L72)。README 直接写 5.5 和子代理。11 月 27 日作者另发的「代码歌曲」通过 X 媒体引用指回这条 151.75 秒短片，不是新作品。旧帖引用的 Fable 5.2《Daisy Bell》又是另一首、另一支片。 [11 月 27 日重发](https://x.com/chetaslua/status/2126345165485072895) · [原作者的 Fable 片](https://x.com/chetaslua/status/2124226316753162597)

### 其他未计入条目

- **新旧两支 anstap 动画的归因都冲突。** 11 月 28 日北京时区的 79 秒《BLACKOUT》X 帖写 5.6，作者仓库写 Fable 5.2。旧版已存疑的 78 秒 Three.js 动画《One Sweep》更早公开过，作者仓库写 Opus 5.5。两者都不是正文收录的《DYNAMO》。 [BLACKOUT 原帖](https://x.com/anstapnever/status/2126408347759128770) · [BLACKOUT 仓库](https://github.com/anstapnever/blackout) · [One Sweep 原帖](https://x.com/anstapnever/status/2125334916305231885) · [One Sweep 仓库](https://github.com/anstapnever/one-sweep)
- **版本不明确。** @shneural 的仿 Anthropic《Claude Pelican 1》发布片在原帖写的是 5.6/6，片中模型本身也是虚构。@notjazii 把草地场景称为 5.6，后续明确说也可能是 Fable 5.5 或别的模型。@fluxxrider 的活动网站只标 Opus-Next。上一轮 @AndrewOnXYZ 也没确定是 Opus 还是 Fable。 [鹈鹕发布片](https://x.com/shneural/status/2125658847323017291) · [草地场景原帖](https://x.com/notjazii/status/2125583440859037877) · [草地场景](https://tests.jazii.dev/tests/opus-next-meadow/) · [活动网站原帖](https://x.com/fluxxrider/status/2126404452106285563) · [Andrew 原帖](https://x.com/AndrewOnXYZ/status/2119109057046892802)
- **只计最早可归属的作品。** @chetaslua 的热门演示视频引用且演示的是 @fluxxrider 同一份演示，没有另做一份。@Klonzu 的直升机对照与 @pr0mptcat 更早的片逐帧对上，尽管重新上传后媒体 ID 不同。@RealFedeURU 在 11 月 30 日的三条对照使用别人的原帖媒体，分别指回 @pr0mptcat 的两条和 @N1njaCodex 的一条。后者也是原始素材来源，但没有从该帖核实运行者及后台模型。 [演示引用帖](https://x.com/chetaslua/status/2125910807943037163) · [直升机重传](https://x.com/Klonzu/status/2126724878908760221) · [对照重传一](https://x.com/RealFedeURU/status/2127191280224731576) · [重传二](https://x.com/RealFedeURU/status/2127189701186769027) · [重传三](https://x.com/RealFedeURU/status/2127189799077314671) · [飞船素材原帖](https://x.com/N1njaCodex/status/2126727842767540693)
- **榜单、无署名对照和传闻不计。** 例如热传的 VoxelBench 图是榜单，不是该发帖人发布的创作；@theaidesk_ 的对照没有一手制作归因。发布日传闻未见 Anthropic 来源。 [榜单帖](https://x.com/Ananth7e/status/2126748393070575687) · [未署名对照](https://x.com/theaidesk_/status/2125972266273943911)
- **两条 Rez 的成品可查，模型归因未对齐。** 《The City Stands Up》原帖归于 5.6／Next，作者给出的仓库写 Opus 5.5，且最终仓库版的声音和片尾在后续迭代加入。《Opus Creates》原帖归于 5.6／Next，作者公开的生成记录只证明请求的是 `claude-opus-5-5`，没有记录实际服务模型，也记录了多个制作阶段。把两条都单列，不据此判定实际使用 5.5 或 5.6。 [城市原帖](https://x.com/RezAIT00/status/2125584762710466881) · [城市仓库](https://github.com/RezAIT00/the-city-stands-up) · [Opus Creates 原帖](https://x.com/RezAIT00/status/2125766502985224495) · [生成记录](https://raw.githubusercontent.com/RezAIT00/agent-demos/main/prompts/creates-everything/generations/opus-5.5-claude-code/generation.json)

搜索并不穷尽所有平台帖子，尤其是只在回复、图片或昵称里标注版本的作品。网页能返回页面也不等于助手逐关试玩或复跑了代码。没有发帖、点赞或回复。下次更新可从本报告截止时间继续做增量，优先复查原作者的项目 README、成品链接和 Anthropic 发布记录。

## 附录：官方版 Claude Opus 5.5 的作品（41 条，与 5.6 不是同一版本）

此附录保留上一轮整理的、正文明确使用 **Claude Opus 5.5** 的案例，便于对照。发布日从 2026-09-22 官方上线起。**请勿把它们当成 Opus 5.6。**

### A. 视频 / 3D

- [用 Opus 5.5 + HyperFrames Studio、全程代码复刻 Kurzgesagt 风格的约 11 分钟讲解片（作者称约 2 小时内完成）](https://x.com/WaterrrMiao/status/2114585876160455057)，作者 Miao Yang @WaterrrMiao，赞 1160 / 转 59 / 浏览 355413，2026-10-26（北京时间）
- [同一提示词对比 GPT-6 Astra 与 Claude Opus 5.5 的生成结果（附演示）](https://x.com/viktoroddy/status/2106324239121100905)，作者 Viktor Oddy @viktoroddy，赞 580 / 转 25 / 浏览 62214，2026-10-03（北京时间）
- [无预制 3D 资产、纯代码生成的飞机场景：对比 Opus 5.5、Gemini 4 Neon、GPT-6.2 Astra（帖内给出大致 API 成本）](https://x.com/ivanainai/status/2123507543544680797)，作者 Ivana @ivanainai，赞 226 / 转 9 / 浏览 72778，2026-11-20（北京时间）
- [森林里漫步的鹿：Tripo API 负责角色生成，Claude Opus 5.5 编写可交互环境，约 1 小时 vibe coded](https://x.com/tripoai/status/2111109914055803222)，作者 Tripo @tripoai，赞 186 / 转 6 / 浏览 14311，2026-10-16（北京时间）
- [Claude Opus 5.5 对 GPT-6 Astra 的 Three.js 三维场景对比（帖内写了耗时与费用）](https://x.com/EnvolDev/status/2119527377109672111)，作者 Tony @EnvolDev，赞 64 / 转 2 / 浏览 7954，2026-11-09（北京时间）
- [作者用 Opus 5.5 做了一批视频并写成教程，连讲解视频本身也是用 Opus 5.5 做的](https://x.com/threeaus/status/2105311415636836842)，作者 陆三金 @threeaus，赞 55 / 转 11 / 浏览 4990，2026-09-30（北京时间）
- [受 Shirota 启发的 Trick or Treat 场景，用 Claude Opus 5.5 + Three.js 制作](https://x.com/techartist_/status/2116566493999792324)，作者 Techartist @techartist_，赞 52 / 转 5 / 浏览 4190，2026-11-01（北京时间）
- [只用一条提示词、用 Claude Opus 5.5 vibe coded 出的 Higgsfield 宇宙场景](https://x.com/higgsfield_ai/status/2102572196623487072)，作者 Higgsfield AI @higgsfield_ai，赞 47 / 转 8 / 浏览 8347，2026-09-23（北京时间）
- [用 Opus 5.5 和预先保存的 Paper Trails skill 制作的 SkillSync 介绍视频](https://x.com/Haleeeemahh/status/2125269438115012808)，作者 Haleemah @Haleeeemahh，赞 41 / 转 1 / 浏览 1562，2026-11-25（北京时间）
- [用 Opus 5.5 + Blender 为自己的 Obsidian 模板 Logo 做的小动画（作者称改了 82 次，并非 one-shot）](https://x.com/eryidebiji/status/2105227570862284961)，作者 二一的笔记 @eryidebiji，赞 28 / 转 0 / 浏览 3934，2026-09-30（北京时间）
- [基于实测人口数据、可用按钮随机生成的眼睛；Three.js + Claude Opus 5.5，161 次提交、4455 行 GLSL](https://x.com/__rockbiter/status/2114728309661851962)，作者 Gianluca Lomarco @__rockbiter，赞 28 / 转 0 / 浏览 3140，2026-10-26（北京时间）
- [用 Opus 5.5 做的账号解封失败故事视频（作者称下午就做完，对比此前用 Codex 迭代三天）](https://x.com/lanshu/status/2111659007564026121)，作者 岚叔 @lanshu，赞 26 / 转 3 / 浏览 15994，2026-10-18（北京时间）
- [用代码（无现成 3D 文件）拆解的爱国者 PAC-3 拦截弹内部结构](https://x.com/kursormaxx/status/2121662880802046398)，作者 Kursor @kursormaxx，赞 18 / 转 1 / 浏览 567，2026-11-15（北京时间）
- [范晓萱《雪人》三十周年纪念 MV：让 Claude Opus 5.5 写 Three.js，逐帧渲染，没有实拍](https://x.com/thinkszyg/status/2117826069101502661)，作者 爆裂队长NEXT @thinkszyg，赞 17 / 转 1 / 浏览 1850，2026-11-04（北京时间）
- [一张图 + 一段脚本生成的三维无人机拆解动画，Claude Opus 5.5 + Three.js](https://x.com/nash9_09/status/2122306022949957845)，作者 Elio Nash @nash9_09，赞 8 / 转 3 / 浏览 254，2026-11-16（北京时间）
- [约 3 小时用 Claude Opus 5.5 + Three.js 搭建的三维海岛世界（海浪、村庄、帆船等）](https://x.com/hasibdreamer35/status/2116002264460705897)，作者 Hasibul Hasan @hasibdreamer35，赞 8 / 转 0 / 浏览 815，2026-10-30（北京时间）
- [Glasswood：可交互的玻璃森林，按住吸气、松开让光波穿过树木；作者称 one-shot](https://x.com/DadWhoBuilds/status/2120720293417431310)，作者 Dad Who Builds @DadWhoBuilds，赞 6 / 转 0 / 浏览 117，2026-11-12（北京时间）

### B. 游戏

- [用 Claude Opus 5.5 vibe coded 的 Roblox Simulator（动物和蛋素材包除外），作者称 3 天发布](https://x.com/killahdev/status/2114173223281783215)，作者 killah @killahdev，赞 267 / 转 2 / 浏览 23496，2026-10-25（北京时间）
- [赛博朋克肉鸽射击游戏：Claude Opus 5.5 在 Claude Code 里经 MCP 调用 Meshy、Blender、ElevenLabs、Unity，从概念图做到可玩的 Windows 构建](https://x.com/VORTEX_Promos/status/2103622389573505119)，作者 VORTEX: AI Bros & AI Arena, Peak AI Buzz @VORTEX_Promos，赞 99 / 转 0 / 浏览 43119，2026-09-26（北京时间）
- [用 Claude Opus 5.5 做的 Splatoon 风格游戏与画廊，作者称将开源](https://x.com/JaydenDavisNC/status/2103669818926961133)，作者 Jayden Davis @JaydenDavisNC，赞 60 / 转 0 / 浏览 3499，2026-09-26（北京时间）
- [36 小时做出的可玩 3D 动漫 TPS，整个游戏打成一个 33 MB 离线 HTML；工具栈为 Fable 5.2 + Opus 5.5 + Tripo + Blender + GPT Image + Suno + Three.js，并非只用 Opus 5.5](https://x.com/Nenlyonis/status/2121562182613967082)，作者 Nenly @Nenlyonis，赞 39 / 转 3 / 浏览 3828，2026-11-14（北京时间）
- [可玩 3D 游戏：绑定、动画和房间为代码生成，模型来自 Tripo；作者写了 2 天、31 次 Claude Code 会话](https://x.com/0xKense1/status/2112619752606642371)，作者 Kensei @0xKense1，赞 24 / 转 2 / 浏览 1261，2026-10-21（北京时间）
- [SKYSHARD：约 3 小时用 Three.js 和 Claude Opus 5.5 做的可玩 3D 游戏，帖内附试玩和源码链接](https://x.com/hasibdreamer35/status/2116099540155768870)，作者 Hasibul Hasan @hasibdreamer35，赞 23 / 转 0 / 浏览 643，2026-10-30（北京时间）
- [手机游戏：代码由 Claude Opus 5.5 完成，语音和音效用 ElevenLabs，无游戏引擎和付费素材](https://x.com/solotechdev/status/2113321891322548580)，作者 SoloTech @solotechdev，赞 23 / 转 0 / 浏览 6900，2026-10-23（北京时间）

### C. 网页

- [用 JavaScript 在 Pele 库上绘制的图表 / 图解，Made with Claude Opus 5.5](https://x.com/kevin_t_ngo/status/2114055708937421113)，作者 Kevin Ngo @kevin_t_ngo，赞 1184 / 转 64 / 浏览 47523，2026-10-25（北京时间）
- [可交互的像素风作品集网站（蝴蝶与花），made with Claude Opus 5.5](https://x.com/ann_nnng/status/2114717745443127698)，作者 Ann Nguyen @ann_nnng，赞 1175 / 转 52 / 浏览 28088，2026-10-26（北京时间）
- [用 Claude Opus 5.5 vibe coded 的 Roblox 缩略图网站，作者称约 2 天](https://x.com/imbreakingblox/status/2114542002142617626)，作者 breakingblox @imbreakingblox，赞 112 / 转 4 / 浏览 10256，2026-10-26（北京时间）
- [Mesa AI 的 Hero 区块：Figma + Claude Opus 5.5，背景另用 nano banana 2.1](https://x.com/uixhassan/status/2114686833783382332)，作者 Hassan @uixhassan，赞 35 / 转 1 / 浏览 1264，2026-10-26（北京时间）
- [作者自己的科技公司官网：Claude Opus 5.5 + Three.js + Lenis](https://x.com/KelvinOmoluyi/status/2119524077131981010)，作者 Kelvin Omoluyi (A Creative Developer) @KelvinOmoluyi，赞 5 / 转 2 / 浏览 158，2026-11-09（北京时间）

### D. 应用

- [自己 vibe coded 的卡路里追踪应用，用来替代付费软件](https://x.com/weswinder/status/2120140801619493000)，作者 Wes Winder @weswinder，赞 46 / 转 0 / 浏览 3657，2026-11-10（北京时间）
- [Jotseed：每日想法管理应用，Made with Claude Opus 5.5](https://x.com/tirthaexe/status/2106296299129823630)，作者 Tirtha Sarker @tirthaexe，赞 25 / 转 0 / 浏览 737，2026-10-03（北京时间）
- [为解决 Windows 11 多显示器和接收器的问题，用 Claude Opus 5.5 vibe coded 的方案](https://x.com/PCMag/status/2109013686203408655)，作者 PCMag @PCMag，赞 6 / 转 0 / 浏览 3156，2026-10-11（北京时间）

### E. 工具

- [基于 Claude Code CLI 的浏览器扩展：用 Opus 5.5 在任意网页上实时重设计，后开源](https://x.com/0xCodez/status/2118469887941030027)，作者 Codez @0xCodez，赞 46 / 转 4 / 浏览 4453，2026-11-06（北京时间）
- [用 Opus 5.5 one-shot 做的自动调音（autotune）插件，并与音乐人一起继续打磨](https://x.com/MichaelSchuier/status/2115754048229933545)，作者 Michael Schuier @MichaelSchuier，赞 5 / 转 1 / 浏览 201，2026-10-29（北京时间）

### F. 其他（视觉设计等，媒介未写明为视频 / 3D 的也包括在此）

- [用 Claude Opus 5.5 做的箔压风格卡片](https://x.com/ann_nnng/status/2106020945462984798)，作者 Ann Nguyen @ann_nnng，赞 2615 / 转 239 / 浏览 200898，2026-10-02（北京时间）
- [用 Claude Opus 5.5 做的万圣节贴纸包](https://x.com/ann_nnng/status/2116468079794545038)，作者 Ann Nguyen @ann_nnng，赞 850 / 转 52 / 浏览 25193，2026-10-31（北京时间）
- [为 One Must Fall 2097 粉丝制作的作品（正文只写 Made with Claude Opus 5.5，未写明是动画、页面还是其他媒介）](https://x.com/WoodruffJared/status/2105880513190007109)，作者 Jared Woodruff @WoodruffJared，赞 567 / 转 27 / 浏览 1190997，2026-10-02（北京时间）
- [万圣节主题作品，Made with Claude Opus 5.5（正文未展开具体形态）](https://x.com/devteamdrew/status/2116638949120647406)，作者 DreW @devteamdrew，赞 84 / 转 8 / 浏览 3048，2026-11-01（北京时间）
- [Joy of Building，Made with Claude Opus 5.5（正文未展开具体形态）](https://x.com/tirthaexe/status/2105654031570059335)，作者 Tirtha Sarker @tirthaexe，赞 39 / 转 0 / 浏览 1210，2026-10-01（北京时间）
- [纸船 The Paper Boat，made with Claude Opus 5.5（正文未展开具体形态）](https://x.com/tirthaexe/status/2105398864652202332)，作者 Tirtha Sarker @tirthaexe，赞 21 / 转 0 / 浏览 1175，2026-10-01（北京时间）
- [Does God answer back? Made with Claude Opus 5.5（正文未展开具体形态）](https://x.com/BennettWaisbren/status/2106123747036102812)，作者 Bennett Waisbren @BennettWaisbren，赞 8 / 转 0 / 浏览 2675，2026-10-03（北京时间）
