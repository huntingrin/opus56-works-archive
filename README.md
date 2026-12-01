# Opus 5.6 灰度作品调研归档

据创作者在 X 上的自述或推测，下面这 36 件作品用到了灰度测试中的 Claude Opus 5.6。有人用代码制作了《海贼王》的动画和配乐，有人把埃菲尔铁塔的施工过程做成可以逐帧回放的网页，还有人围绕轨道和引力设计了 12 关解谜游戏《PERIAPSIS》。

[作品列表（36）](#作品列表) · [较早补录（10）](#较早补录) · [上一版保留（16）](#上一版保留) · [存疑与排除（21）](#存疑与排除) · [Opus 5.5 对照（39）](#opus-55-对照) · [补充引用（8）](#补充引用)

## 作品列表

### 递归自我改进（RSI）科普短片

一部用动画讲解递归自我改进的科普短片。作者在回复里分享了提示词，称一次生成约花了一小时，部分场景用本机显卡渲染。

作者　Nikita（fluxxrider）　·　原帖　[x.com/fluxxrider/status/2125639426416202093](https://x.com/fluxxrider/status/2125639426416202093)

<picture>
  <source type="image/webp" srcset="previews/2125639426416202093.webp">
  <img src="previews/2125639426416202093.gif" width="864" alt="递归自我改进（RSI）科普短片 · 视频节选">
</picture>

### 《海贼王》纯代码动画

作者说，他用代码生成了《海贼王》角色的动画和配乐。作者后来在回复中更正了原帖误写的片名。

作者　Chetaslua　·　原帖　[x.com/chetaslua/status/2125590864043082001](https://x.com/chetaslua/status/2125590864043082001)

<picture>
  <source type="image/webp" srcset="previews/2125590864043082001.webp">
  <img src="previews/2125590864043082001.gif" width="864" alt="《海贼王》纯代码动画 · 视频节选">
</picture>

### 雪地铲雪车 Three.js 对照

作者用两款模型制作雪地铲雪车的 Three.js 场景，并把结果放在一起展示。作者记录的耗时分别为 37 分钟（自述的 Opus 5.6）和 20 分钟（GPT-6.2 Astra）。

作者　PromptCat（pr0mptcat）　·　原帖　[x.com/pr0mptcat/status/2126671870447817084](https://x.com/pr0mptcat/status/2126671870447817084)

<picture>
  <source type="image/webp" srcset="previews/2126671870447817084.webp">
  <img src="previews/2126671870447817084.gif" width="641" alt="雪地铲雪车 Three.js 对照 · 视频节选">
</picture>

### 让模型自己展示动画能力

作者让模型自行选择如何展示动画能力，原帖放出了模型编写的代码动效。

作者　Nikita（fluxxrider）　·　原帖　[x.com/fluxxrider/status/2125591947649876297](https://x.com/fluxxrider/status/2125591947649876297)

<picture>
  <source type="image/webp" srcset="previews/2125591947649876297.webp">
  <img src="previews/2125591947649876297.gif" width="864" alt="让模型自己展示动画能力 · 视频节选">
</picture>

### Blender 做的「人在模拟中使用 Claude」短片

作者称全部用代码、没有手点 Blender，片内有两个玩法演示，不当成可试玩游戏。

作者　Chris（ChrisGPT）　·　原帖　[x.com/ChrisGPT/status/2126435377409921507](https://x.com/ChrisGPT/status/2126435377409921507)

<picture>
  <source type="image/webp" srcset="previews/2126435377409921507.webp">
  <img src="previews/2126435377409921507.gif" width="864" alt="Blender 做的「人在模拟中使用 Claude」短片 · 视频节选">
</picture>

### 夜间跑道客机对照

两段动画都表现夜间跑道上的客机。作者记录的制作时间分别为 26 分钟（自述的 Opus 5.6）和 13 分钟（Opus 5.5）。

作者　PromptCat（pr0mptcat）　·　原帖　[x.com/pr0mptcat/status/2126790233543123361](https://x.com/pr0mptcat/status/2126790233543123361)

<picture>
  <source type="image/webp" srcset="previews/2126790233543123361.webp">
  <img src="previews/2126790233543123361.gif" width="641" alt="夜间跑道客机对照 · 视频节选">
</picture>

### 《编辑现实》纯代码短片

作者让模型做一段编辑现实的影像，原帖展示转场和运镜。

作者　Pankaj Kumar（pankajkumar\_dev）　·　原帖　[x.com/pankajkumar_dev/status/2125578816529805529](https://x.com/pankajkumar_dev/status/2125578816529805529)

<picture>
  <source type="image/webp" srcset="previews/2125578816529805529.webp">
  <img src="previews/2125578816529805529.gif" width="864" alt="《编辑现实》纯代码短片 · 视频节选">
</picture>

### 巨型机械角色 Three.js 动画

同一个机械角色先以无色模型展示，再展示上色后的效果。作者称整个 Three.js 动画都用代码完成。

作者　Rez（RezAIT00）　·　原帖　[x.com/RezAIT00/status/2125651441322733608](https://x.com/RezAIT00/status/2125651441322733608)

<picture>
  <source type="image/webp" srcset="previews/2125651441322733608.webp">
  <img src="previews/2125651441322733608.gif" width="864" alt="巨型机械角色 Three.js 动画 · 视频节选">
</picture>

### Blender 青铜头盔对照

作者展示同参考下的两种材质效果，报自称 5.6 版 46 分钟、GPT-6.2 Astra 版 32 分钟，与尖刺头盔不是同一参考。

作者　NinjaCodex（N1njaCodex）　·　原帖　[x.com/N1njaCodex/status/2126806687852150815](https://x.com/N1njaCodex/status/2126806687852150815)

<picture>
  <source type="image/webp" srcset="previews/2126806687852150815.webp">
  <img src="previews/2126806687852150815.gif" width="684" alt="Blender 青铜头盔对照 · 视频节选">
</picture>

### 夕阳水面上的机械与怪兽动画

作者称以 Python 逐帧绘制，没有图像或视频生成模型。

作者　Lee Lin | AI（LeeLinAI123）　·　原帖　[x.com/LeeLinAI123/status/2125768540800311688](https://x.com/LeeLinAI123/status/2125768540800311688)

<picture>
  <source type="image/webp" srcset="previews/2125768540800311688.webp">
  <img src="previews/2125768540800311688.gif" width="864" alt="夕阳水面上的机械与怪兽动画 · 视频节选">
</picture>

### 夜空飞行画面对照

作者报自称 5.6 单跑 45 分钟，Fable 5.2 加 GPT-6.2 Astra 为 83 分钟，分工不同，不能当公平测速。

作者　PromptCat（pr0mptcat）　·　原帖　[x.com/pr0mptcat/status/2126328315602452812](https://x.com/pr0mptcat/status/2126328315602452812)

<picture>
  <source type="image/webp" srcset="previews/2126328315602452812.webp">
  <img src="previews/2126328315602452812.gif" width="641" alt="夜空飞行画面对照 · 视频节选">
</picture>

### 冻雨夜路撒盐车对照

作者报自称 5.6 版 47 分钟、5.5 版 14 分钟。转传以此帖为准。

作者　PromptCat（pr0mptcat）　·　原帖　[x.com/pr0mptcat/status/2127084673738133825](https://x.com/pr0mptcat/status/2127084673738133825)

<picture>
  <source type="image/webp" srcset="previews/2127084673738133825.webp">
  <img src="previews/2127084673738133825.gif" width="641" alt="冻雨夜路撒盐车对照 · 视频节选">
</picture>

### 《DYNAMO》50 秒手绘风动画

一支 50 秒的手绘风格动画。作者说多个代理参与了逐帧生成，并在项目仓库公开了源码和正片。

作者　anstap（anstapnever）　·　原帖　[x.com/anstapnever/status/2126775685859721314](https://x.com/anstapnever/status/2126775685859721314)

<picture>
  <source type="image/webp" srcset="previews/2126775685859721314.webp">
  <img src="previews/2126775685859721314.gif" width="864" alt="《DYNAMO》50 秒手绘风动画 · 视频节选">
</picture>

### 日本安宅船

与自称 5.5 的版本用同一提示词，作者同时保留「如果这真是 5.6」的限定。

作者　Vib3Coded　·　原帖　[x.com/vib3coded/status/2125766986344862095](https://x.com/vib3coded/status/2125766986344862095)

<picture>
  <source type="image/webp" srcset="previews/2125766986344862095.webp">
  <img src="previews/2125766986344862095.gif" width="652" alt="日本安宅船 · 视频节选">
</picture>

### Blender 办公室漫游

作者称用一条提示词约一小时完成布局、家具和场景，提示词放在回复。

作者　m0h（exploraX\_）　·　原帖　[x.com/exploraX_/status/2126661030931505641](https://x.com/exploraX_/status/2126661030931505641)

<picture>
  <source type="image/webp" srcset="previews/2126661030931505641.webp">
  <img src="previews/2126661030931505641.gif" width="864" alt="Blender 办公室漫游 · 视频节选">
</picture>

### DeLorean 跑车的 Blender 对照

作者称模型写 Python 驱动 Blender、未手动操作或使用现成 3D 资产，5.6 路由版 21 分钟，另有方法模板。

作者　noclipepe　·　原帖　[x.com/noclipepe/status/2126381294569292123](https://x.com/noclipepe/status/2126381294569292123)

<picture>
  <source type="image/webp" srcset="previews/2126381294569292123.webp">
  <img src="previews/2126381294569292123.gif" width="800" alt="DeLorean 跑车的 Blender 对照 · 视频节选">
</picture>

### Blender 大型货机同提示词对照

作者称获取早期访问，报自称 5.6 版 44 分钟，Fable 5.2 版 75 分钟且额外迭代 11 轮。

作者　Superior（andreysuperior）　·　原帖　[x.com/andreysuperior/status/2127073670430445753](https://x.com/andreysuperior/status/2127073670430445753)

<picture>
  <source type="image/webp" srcset="previews/2127073670430445753.webp">
  <img src="previews/2127073670430445753.gif" width="864" alt="Blender 大型货机同提示词对照 · 视频节选">
</picture>

### Blender 武士建模对照

同提示词和参考，作者报自称 5.6 版 60 分钟、15.90 美元，Fable 5.2 版 115 分钟、33.97 美元。

作者　Superior（andreysuperior）　·　原帖　[x.com/andreysuperior/status/2126689636147765736](https://x.com/andreysuperior/status/2126689636147765736)

<picture>
  <source type="image/webp" srcset="previews/2126689636147765736.webp">
  <img src="previews/2126689636147765736.gif" width="450" alt="Blender 武士建模对照 · 视频节选">
</picture>

### 苍鹭指挥贝多芬《田园》

作者称使用 Python，让闪电配合节拍。虽引用前作，原帖附的是不同视频。

作者　Lee Lin | AI（LeeLinAI123）　·　原帖　[x.com/LeeLinAI123/status/2125747485029306424](https://x.com/LeeLinAI123/status/2125747485029306424)

<picture>
  <source type="image/webp" srcset="previews/2125747485029306424.webp">
  <img src="previews/2125747485029306424.gif" width="864" alt="苍鹭指挥贝多芬《田园》 · 视频节选">
</picture>

### Blender 深红角斗士头盔对照

另一组参考和成品，作者报自称 5.6 版 52 分钟、GPT-6.2 Astra 版 29 分钟。

作者　NinjaCodex（N1njaCodex）　·　原帖　[x.com/N1njaCodex/status/2127007209557045563](https://x.com/N1njaCodex/status/2127007209557045563)

<picture>
  <source type="image/webp" srcset="previews/2127007209557045563.webp">
  <img src="previews/2127007209557045563.gif" width="684" alt="Blender 深红角斗士头盔对照 · 视频节选">
</picture>

### JavaScript 逐帧绘制短片

作者称没有使用图像或视频生成模型。原帖附新的独立视频。

作者　Lee Lin | AI（LeeLinAI123）　·　原帖　[x.com/LeeLinAI123/status/2125995142842593766](https://x.com/LeeLinAI123/status/2125995142842593766)

<picture>
  <source type="image/webp" srcset="previews/2125995142842593766.webp">
  <img src="previews/2125995142842593766.gif" width="864" alt="JavaScript 逐帧绘制短片 · 视频节选">
</picture>

### 儿童画变成跳动的毛绒老鼠

作者称用儿童画作参考，15 分钟生成演示，保留大眼睛和手绘尾巴。

作者　NinjaCodex（N1njaCodex）　·　原帖　[x.com/N1njaCodex/status/2126477464712904994](https://x.com/N1njaCodex/status/2126477464712904994)

<picture>
  <source type="image/webp" srcset="previews/2126477464712904994.webp">
  <img src="previews/2126477464712904994.gif" width="450" alt="儿童画变成跳动的毛绒老鼠 · 视频节选">
</picture>

### Three.js 可翻页立体书

使用同一提示词且不加载现成资产，作者报自称 5.6 版 49 分钟，GPT-6.2 Astra 版 21 分钟。

作者　noclipepe　·　原帖　[x.com/noclipepe/status/2126609502170485147](https://x.com/noclipepe/status/2126609502170485147)

<picture>
  <source type="image/webp" srcset="previews/2126609502170485147.webp">
  <img src="previews/2126609502170485147.gif" width="800" alt="Three.js 可翻页立体书 · 视频节选">
</picture>

### 儿童画变成长颈毛绒狮子

作者展示另一张儿童画及相应的 3D 成品，报 15 分钟。

作者　NinjaCodex（N1njaCodex）　·　原帖　[x.com/N1njaCodex/status/2126658066963927525](https://x.com/N1njaCodex/status/2126658066963927525)

<picture>
  <source type="image/webp" srcset="previews/2126658066963927525.webp">
  <img src="previews/2126658066963927525.gif" width="478" alt="儿童画变成长颈毛绒狮子 · 视频节选">
</picture>

### Blender 防毒面具雕刻对照

两版使用同一参考和提示词，两段展示附在同一原帖。

作者　noclipepe　·　原帖　[x.com/noclipepe/status/2126253248155705814](https://x.com/noclipepe/status/2126253248155705814)

<picture>
  <source type="image/webp" srcset="previews/2126253248155705814.webp">
  <img src="previews/2126253248155705814.gif" width="800" alt="Blender 防毒面具雕刻对照 · 视频节选">
</picture>

### 深海教堂与黄铜潜艇

作者称 Python 和 Blender 生成画面，没有用图像或视频模型。

作者　Lee Lin | AI（LeeLinAI123）　·　原帖　[x.com/LeeLinAI123/status/2125709018320769326](https://x.com/LeeLinAI123/status/2125709018320769326)

<picture>
  <source type="image/webp" srcset="previews/2125709018320769326.webp">
  <img src="previews/2125709018320769326.gif" width="864" alt="深海教堂与黄铜潜艇 · 视频节选">
</picture>

### Blender 白色尖刺头盔对照

作者称给两模型同一参考，报自称 5.6 版 43 分钟、GPT-6.2 Astra 版 29 分钟。

作者　NinjaCodex（N1njaCodex）　·　原帖　[x.com/N1njaCodex/status/2127134354958668129](https://x.com/N1njaCodex/status/2127134354958668129)

<picture>
  <source type="image/webp" srcset="previews/2127134354958668129.webp">
  <img src="previews/2127134354958668129.gif" width="697" alt="Blender 白色尖刺头盔对照 · 视频节选">
</picture>

### Vox 风格地图解说动画

作者称一条提示词加旁白完成，原帖分享做法。

作者　anstap（anstapnever）　·　原帖　[x.com/anstapnever/status/2125697347749589023](https://x.com/anstapnever/status/2125697347749589023)

<picture>
  <source type="image/webp" srcset="previews/2125697347749589023.webp">
  <img src="previews/2125697347749589023.gif" width="450" alt="Vox 风格地图解说动画 · 视频节选">
</picture>

### 埃菲尔铁塔施工过程

中文原帖展示零外部资产、零贴图的单页 HTML 逐帧回放。

作者　产品晓东（qingzhoucloud）　·　原帖　[x.com/qingzhoucloud/status/2125935039338955119](https://x.com/qingzhoucloud/status/2125935039338955119)

<picture>
  <source type="image/webp" srcset="previews/2125935039338955119.webp">
  <img src="previews/2125935039338955119.gif" width="864" alt="埃菲尔铁塔施工过程 · 视频节选">
</picture>

### 纯代码演唱《Daisy Bell》

作者称用 Python 合成歌声，视频与声音都由代码生成。与 ChetasLua 的同曲作品不是同一条。

作者　Elias（Herolias）　·　原帖　[x.com/Herolias/status/2125571095298453797](https://x.com/Herolias/status/2125571095298453797)

<picture>
  <source type="image/webp" srcset="previews/2125571095298453797.webp">
  <img src="previews/2125571095298453797.gif" width="861" alt="纯代码演唱《Daisy Bell》 · 视频节选">
</picture>

### 《The Last Boring Slide》互动演示

围绕「让演示文稿自我更新」设计的互动网页，作者在回复补了提示词及 xhigh 路由自述。

作者　Nikita（fluxxrider）　·　原帖　[x.com/fluxxrider/status/2125622238481371372](https://x.com/fluxxrider/status/2125622238481371372)

<picture>
  <source type="image/webp" srcset="previews/2125622238481371372.webp">
  <img src="previews/2125622238481371372.gif" width="864" alt="《The Last Boring Slide》互动演示 · 归档网页实录">
</picture>

### 《We Taught Sand to Talk》互动演示

从沙粒讲到 AI 芯片，共 12 个互动段落。措辞沿用热门演示帖的句式，但 Artifact ID 不同，作者在回复贴了自己的单页 HTML 提示词。提示词里出现 5.5 字样，本轮未获得可验的后台模型 ID。

作者　Jay Patel（jayypatel18）　·　原帖　[x.com/jayypatel18/status/2126678246100234372](https://x.com/jayypatel18/status/2126678246100234372)

<picture>
  <source type="image/webp" srcset="previews/2126678246100234372.webp">
  <img src="previews/2126678246100234372.gif" width="864" alt="《We Taught Sand to Talk》互动演示 · 归档网页实录">
</picture>

### 《PERIAPSIS》轨道重力解谜

一款利用轨道和引力解谜的网页游戏，公开版本有 12 关。作者将使用的模型描述为「疑似 Opus 5.6」。

作者　金のニワトリ（gosrum）　·　原帖　[x.com/gosrum/status/2125982268414136472](https://x.com/gosrum/status/2125982268414136472)

<picture>
  <source type="image/webp" srcset="previews/2125982268414136472.webp">
  <img src="previews/2125982268414136472.gif" width="864" alt="《PERIAPSIS》轨道重力解谜 · 视频节选">
</picture>

### Three.js 特斯拉座舱泊车原型

作者称其账号被路由，展示可在座舱里选车位的玩法。原帖有视频，未核实公开试玩，回复提到 5.5 xhigh 做规划、High 做构建。

作者　Serik（sshayahmet）　·　原帖　[x.com/sshayahmet/status/2125650902321344775](https://x.com/sshayahmet/status/2125650902321344775)

<picture>
  <source type="image/webp" srcset="previews/2125650902321344775.webp">
  <img src="previews/2125650902321344775.gif" width="864" alt="Three.js 特斯拉座舱泊车原型 · 视频节选">
</picture>

### 天空景色对照

同帖展示作者标为 5.5／5.6 的两张画面。耗时没有控制变量，不作为速度证据。 下图依次展示原图全貌与局部。

作者　bluedev（blueemi99）　·　原帖　[x.com/blueemi99/status/2125710068133794178](https://x.com/blueemi99/status/2125710068133794178)

<picture>
  <source type="image/webp" srcset="previews/2125710068133794178.webp">
  <img src="previews/2125710068133794178.gif" width="800" alt="天空景色对照 · 原图局部放大">
</picture>

### 纯代码像素画组

同一原帖直接附四幅图，作为一组作品收录。 下图轮播原帖图片。

作者　bluedev（blueemi99）　·　原帖　[x.com/blueemi99/status/2125620073448575345](https://x.com/blueemi99/status/2125620073448575345)

<picture>
  <source type="image/webp" srcset="previews/2125620073448575345.webp">
  <img src="previews/2125620073448575345.gif" width="864" alt="纯代码像素画组 · 原图轮播">
</picture>

## 较早补录

### 风雨中的海上救援直升机

作者称同任务 17／47 分钟。提示词为单页 HTML、WebGL2 与 Web Audio。晚些时候 X 用户 Klonzu 的上传是同一片，未另计。

作者　PromptCat（pr0mptcat）　·　原帖　[x.com/pr0mptcat/status/2125301257439170740](https://x.com/pr0mptcat/status/2125301257439170740)

<picture>
  <source type="image/webp" srcset="previews/2125301257439170740.webp">
  <img src="previews/2125301257439170740.gif" width="641" alt="风雨中的海上救援直升机 · 视频节选">
</picture>

### 纯 Three.js 第一人称射击游戏

作者报约三小时，原帖有演示，未核实公开试玩。

作者　Rez（RezAIT00）　·　原帖　[x.com/RezAIT00/status/2125368341002924390](https://x.com/RezAIT00/status/2125368341002924390)

<picture>
  <source type="image/webp" srcset="previews/2125368341002924390.webp">
  <img src="previews/2125368341002924390.gif" width="864" alt="纯 Three.js 第一人称射击游戏 · 视频节选">
</picture>

### 3D 挖掘机模拟器

两版同一提示词，不用外部模型、图像或贴图，单 HTML。

作者　루샨 lucian（lucian\_\_03）　·　原帖　[x.com/lucian__03/status/2125410894939111807](https://x.com/lucian__03/status/2125410894939111807)

<picture>
  <source type="image/webp" srcset="previews/2125410894939111807.webp">
  <img src="previews/2125410894939111807.gif" width="864" alt="3D 挖掘机模拟器 · 视频节选">
</picture>

### 跨历史文化动画

作者称被路由，在回复说明按帧生成的 JavaScript 和 xHigh 设置。

作者　Ishu Agrawal（ishuagra02）　·　原帖　[x.com/ishuagra02/status/2125345032697999523](https://x.com/ishuagra02/status/2125345032697999523)

<picture>
  <source type="image/webp" srcset="previews/2125345032697999523.webp">
  <img src="previews/2125345032697999523.gif" width="864" alt="跨历史文化动画 · 视频节选">
</picture>

### 公版歌曲纯代码动效

作者让模型自选公版歌曲，用单 HTML 重做，与之后草地场景不是同一作品。

作者　J A Z I I（notjazii）　·　原帖　[x.com/notjazii/status/2125517704031621562](https://x.com/notjazii/status/2125517704031621562)

<picture>
  <source type="image/webp" srcset="previews/2125517704031621562.webp">
  <img src="previews/2125517704031621562.gif" width="864" alt="公版歌曲纯代码动效 · 视频节选">
</picture>

### 20 词提示的塔防游戏

作者称一次生成可玩版本，公开原帖展示预告片，未核实试玩。

作者　Salio（Mr\_Salio）　·　原帖　[x.com/Mr_Salio/status/2125222399809409109](https://x.com/Mr_Salio/status/2125222399809409109)

<picture>
  <source type="image/webp" srcset="previews/2125222399809409109.webp">
  <img src="previews/2125222399809409109.gif" width="864" alt="20 词提示的塔防游戏 · 视频节选">
</picture>

### 机械表拆装动画

作者给出齿轮、发条和拆解再组装的演示。

作者　루샨 lucian（lucian\_\_03）　·　原帖　[x.com/lucian__03/status/2125364841858953393](https://x.com/lucian__03/status/2125364841858953393)

<picture>
  <source type="image/webp" srcset="previews/2125364841858953393.webp">
  <img src="previews/2125364841858953393.gif" width="864" alt="机械表拆装动画 · 视频节选">
</picture>

### 章鱼细节演示

作者明确说是自己的 5.6 灰度实测，原帖带视频。

作者　Fries（RJasonHA）　·　原帖　[x.com/RJasonHA/status/2125214401343128023](https://x.com/RJasonHA/status/2125214401343128023)

<picture>
  <source type="image/webp" srcset="previews/2125214401343128023.webp">
  <img src="previews/2125214401343128023.gif" width="864" alt="章鱼细节演示 · 视频节选">
</picture>

### 写实 3D 龙

首帖为静态展示，窗口内追加的动画算同一件作品。 下图轮播原帖图片。

作者　Elias（Herolias）　·　原帖　[x.com/Herolias/status/2125323535224815793](https://x.com/Herolias/status/2125323535224815793)

<picture>
  <source type="image/webp" srcset="previews/2125323535224815793.webp">
  <img src="previews/2125323535224815793.gif" width="864" alt="写实 3D 龙 · 原图轮播">
</picture>

### Minecraft Clone 网页原型

已定位原作者测试串。较热的后续视频由另一个账号转述，未另计。 下图轮播原帖图片。

作者　Elias（Herolias）　·　原帖　[x.com/Herolias/status/2125203763581370459](https://x.com/Herolias/status/2125203763581370459)

<picture>
  <source type="image/webp" srcset="previews/2125203763581370459.webp">
  <img src="previews/2125203763581370459.gif" width="864" alt="Minecraft Clone 网页原型 · 原图轮播">
</picture>

## 上一版保留

### 灰度测试对照演示

灰度测试对照演示：作者称相对 Opus 5.5 有明显跃升，并写明对比和检测提示词在回复中。这是 11 月 24 日这波灰度讨论的源头帖之一。 下图依次展示原图全貌与局部。

作者　leo 🐾（synthwavedd）　·　原帖　[x.com/synthwavedd/status/2125018875217547382](https://x.com/synthwavedd/status/2125018875217547382)

<picture>
  <source type="image/webp" srcset="previews/2125018875217547382.webp">
  <img src="previews/2125018875217547382.gif" width="853" alt="灰度测试对照演示 · 原图局部放大">
</picture>

### 可交互三维海盗船

让自称的 Opus 5.6 做可交互海盗船航海三维场景，纯代码、无外部素材。

作者　J A Z I I（notjazii）　·　原帖　[x.com/notjazii/status/2125249122685129131](https://x.com/notjazii/status/2125249122685129131)

<picture>
  <source type="image/webp" srcset="previews/2125249122685129131.webp">
  <img src="previews/2125249122685129131.gif" width="864" alt="可交互三维海盗船 · 视频节选">
</picture>

### 鹈鹕骑车三维短片

鹈鹕骑车三维短片，作者称被路由到新模型后效果明显强于 5.5。

作者　J A Z I I（notjazii）　·　原帖　[x.com/notjazii/status/2125235869716287677](https://x.com/notjazii/status/2125235869716287677)

<picture>
  <source type="image/webp" srcset="previews/2125235869716287677.webp">
  <img src="previews/2125235869716287677.gif" width="864" alt="鹈鹕骑车三维短片 · 视频节选">
</picture>

### 夸张的鹈鹕 SVG

同一讨论线程里，作者又称做了自己见过最夸张的鹈鹕 SVG（接在灰度对照帖的回复中） 下图依次展示原图全貌与局部。

作者　leo 🐾（synthwavedd）　·　原帖　[x.com/synthwavedd/status/2125023277441810892](https://x.com/synthwavedd/status/2125023277441810892)

<picture>
  <source type="image/webp" srcset="previews/2125023277441810892.webp">
  <img src="previews/2125023277441810892.gif" width="864" alt="夸张的鹈鹕 SVG · 原图局部放大">
</picture>

### Python 逐帧动画

用 Python 逐帧绘制的动画，未使用图像或视频生成模型。

作者　Lee Lin | AI（LeeLinAI123）　·　原帖　[x.com/LeeLinAI123/status/2125403314221142191](https://x.com/LeeLinAI123/status/2125403314221142191)

<picture>
  <source type="image/webp" srcset="previews/2125403314221142191.webp">
  <img src="previews/2125403314221142191.gif" width="864" alt="Python 逐帧动画 · 视频节选">
</picture>

### 东京街景模型对照

同一提示词、xhigh 模式下的东京场景 one-shot：对比自称 Opus 5.6(next) 与 Opus 5.5。

作者　Rez（RezAIT00）　·　原帖　[x.com/RezAIT00/status/2125069082093359527](https://x.com/RezAIT00/status/2125069082093359527)

<picture>
  <source type="image/webp" srcset="previews/2125069082093359527.webp">
  <img src="previews/2125069082093359527.gif" width="864" alt="东京街景模型对照 · 视频节选">
</picture>

### Three.js 坦克模型对照

用 Three.js 做的 M1 Abrams 坦克对照：先用 Opus 5.5 做过一版，再用自称的 Opus 5.6 跑同一提示词。

作者　Vib3Coded　·　原帖　[x.com/vib3coded/status/2125313222488252689](https://x.com/vib3coded/status/2125313222488252689)

<picture>
  <source type="image/webp" srcset="previews/2125313222488252689.webp">
  <img src="previews/2125313222488252689.gif" width="640" alt="Three.js 坦克模型对照 · 视频节选">
</picture>

### 会写书法的机器

one-shot 灰度测试：让模型自选有把握的题材，做成一台真实书法机器的视频，作者称未再修改。

作者　Lemomo（lemomo\_ai）　·　原帖　[x.com/lemomo_ai/status/2125250592243155013](https://x.com/lemomo_ai/status/2125250592243155013)

<picture>
  <source type="image/webp" srcset="previews/2125250592243155013.webp">
  <img src="previews/2125250592243155013.gif" width="864" alt="会写书法的机器 · 视频节选">
</picture>

### 逼真的鹈鹕 SVG

自称被从 Opus 5.5 路由到 5.6 后画出的鹈鹕 SVG，作者称是见过最逼真的一版。 下图轮播原帖图片。

作者　bluedev（blueemi99）　·　原帖　[x.com/blueemi99/status/2125232783631216905](https://x.com/blueemi99/status/2125232783631216905)

<picture>
  <source type="image/webp" srcset="previews/2125232783631216905.webp">
  <img src="previews/2125232783631216905.gif" width="864" alt="逼真的鹈鹕 SVG · 原图轮播">
</picture>

### 30 秒看纽约 400 年变迁

30 秒呈现纽约 400 年变迁，约 15.8 万个立方体点亮；作者写明纯代码、无视频模型。

作者　Lee Lin | AI（LeeLinAI123）　·　原帖　[x.com/LeeLinAI123/status/2125362983278682164](https://x.com/LeeLinAI123/status/2125362983278682164)

<picture>
  <source type="image/webp" srcset="previews/2125362983278682164.webp">
  <img src="previews/2125362983278682164.gif" width="864" alt="30 秒看纽约 400 年变迁 · 视频节选">
</picture>

### 霸王龙手办细节对照

霸王龙手办级细节对照测试，作者感觉自称的 Opus 5.6 在细节上好于 5.5。

作者　Fries（RJasonHA）　·　原帖　[x.com/RJasonHA/status/2125476206615351408](https://x.com/RJasonHA/status/2125476206615351408)

<picture>
  <source type="image/webp" srcset="previews/2125476206615351408.webp">
  <img src="previews/2125476206615351408.gif" width="450" alt="霸王龙手办细节对照 · 视频节选">
</picture>

### 同提示词动画对照

同一提示词的动画对照，作者称 Opus 5.6 效果已接近可直接出动画片。 画面取自 marcthecreatorr 发布的原帖。

作者　AI Fun（ai\_funss）　·　原帖　[x.com/ai_funss/status/2125267084959695292](https://x.com/ai_funss/status/2125267084959695292)

<picture>
  <source type="image/webp" srcset="previews/2125267084959695292.webp">
  <img src="previews/2125267084959695292.gif" width="800" alt="同提示词动画对照 · 视频节选">
</picture>

### Three.js 纯代码跑车

xhigh、零外部资产，用 Three.js 纯代码手搓跑车：左为自称灰度中的 Opus 5.6（约 30 分钟），右为 Opus 5.5（约 50 分钟） 画面取自 RezAIT00 发布的原帖。

作者　CF长风（cfenghub）　·　原帖　[x.com/cfenghub/status/2125189939100872886](https://x.com/cfenghub/status/2125189939100872886)

<picture>
  <source type="image/webp" srcset="previews/2125189939100872886.webp">
  <img src="previews/2125189939100872886.gif" width="864" alt="Three.js 纯代码跑车 · 视频节选">
</picture>

### 创意前端开发者网站对照

用自称被路由的 Opus 5.6 与 Opus 5.5 各做一份创意前端开发者网站（不允许使用 skills），作者称 5.6 明显更强。

作者　J A Z I I（notjazii）　·　原帖　[x.com/notjazii/status/2125298800646602976](https://x.com/notjazii/status/2125298800646602976)

<picture>
  <source type="image/webp" srcset="previews/2125298800646602976.webp">
  <img src="previews/2125298800646602976.gif" width="864" alt="创意前端开发者网站对照 · 视频节选">
</picture>

### 一条提示生成网站

作者称用即将到来的 / 灰度中的 Opus 5.6 one-shot 做了一个网站。

作者　Nikita（fluxxrider）　·　原帖　[x.com/fluxxrider/status/2125189502700597647](https://x.com/fluxxrider/status/2125189502700597647)

<picture>
  <source type="image/webp" srcset="previews/2125189502700597647.webp">
  <img src="previews/2125189502700597647.gif" width="864" alt="一条提示生成网站 · 归档网页实录">
</picture>

### Three.js「蚁群」构建工作流

把工作流做成 Three.js「蚁群」可视化：橙蚁构建、白蚁审查、红灯返工；作者称不是 one-shot，改了 8 轮。互动很低，但正文是明确的第一人称作品。

作者　Hadi Jafri（HadijafriAI）　·　原帖　[x.com/HadijafriAI/status/2125381249476821442](https://x.com/HadijafriAI/status/2125381249476821442)

<picture>
  <source type="image/webp" srcset="previews/2125381249476821442.webp">
  <img src="previews/2125381249476821442.gif" width="864" alt="Three.js「蚁群」构建工作流 · 视频节选">
</picture>

## 存疑与排除

### 《The Tea Ride》原帖

X 帖归于 Opus 5.6，项目提交共作署名却是 Opus 5.5。署名并不是后台模型日志。

作者　Chetaslua　·　原帖　[x.com/chetaslua/status/2125253343480275008](https://x.com/chetaslua/status/2125253343480275008)

<picture>
  <source type="image/webp" srcset="previews/2125253343480275008.webp">
  <img src="previews/2125253343480275008.gif" width="864" alt="《The Tea Ride》原帖 · 视频节选">
</picture>

### 《The Last Page》原帖

X 帖归于 5.6，提交署名是 5.5。制作提示词要求片尾改写成 5.6，截图是 Opus 5.5 Extra 客户端标签。

作者　Chetaslua　·　原帖　[x.com/chetaslua/status/2125226204764733481](https://x.com/chetaslua/status/2125226204764733481)

<picture>
  <source type="image/webp" srcset="previews/2125226204764733481.webp">
  <img src="previews/2125226204764733481.gif" width="864" alt="《The Last Page》原帖 · 视频节选">
</picture>

### 《Noroi / Iwai》原帖

X 帖归于 Opus 5.6，项目提交共作署名却是 Opus 5.5。

作者　Chetaslua　·　原帖　[x.com/chetaslua/status/2125331978891461023](https://x.com/chetaslua/status/2125331978891461023)

<picture>
  <source type="image/webp" srcset="previews/2125331978891461023.webp">
  <img src="previews/2125331978891461023.gif" width="864" alt="《Noroi / Iwai》原帖 · 视频节选">
</picture>

### 《bide / Danny Boy》原帖

X 帖归于 Opus 5.6，项目 README 写明 Opus 5.5 和子代理。

作者　Chetaslua　·　原帖　[x.com/chetaslua/status/2125288009990103316](https://x.com/chetaslua/status/2125288009990103316)

<picture>
  <source type="image/webp" srcset="previews/2125288009990103316.webp">
  <img src="previews/2125288009990103316.gif" width="864" alt="《bide / Danny Boy》原帖 · 视频节选">
</picture>

### 《bide / Danny Boy》11 月 27 日重发

X 媒体引用指回原作者此前的 151.75 秒短片，不是独立新作品。

作者　Chetaslua　·　原帖　[x.com/chetaslua/status/2126345165485072895](https://x.com/chetaslua/status/2126345165485072895)

<picture>
  <source type="image/webp" srcset="previews/2125288009990103316.webp">
  <img src="previews/2125288009990103316.gif" width="864" alt="《bide / Danny Boy》11 月 27 日重发 · 视频节选">
</picture>

### 《BLACKOUT》79 秒动画

X 帖写 Opus 5.6，作者的 GitHub 仓库写 Claude Fable 5.2。不是《DYNAMO》。

作者　anstap（anstapnever）　·　原帖　[x.com/anstapnever/status/2126408347759128770](https://x.com/anstapnever/status/2126408347759128770)

<picture>
  <source type="image/webp" srcset="previews/2126408347759128770.webp">
  <img src="previews/2126408347759128770.gif" width="864" alt="《BLACKOUT》79 秒动画 · 视频节选">
</picture>

### 《One Sweep》78 秒 Three.js 动画

这支片更早公开过。作者仓库写 Opus 5.5，不计入 5.6 主案例。

作者　anstap（anstapnever）　·　原帖　[x.com/anstapnever/status/2125334916305231885](https://x.com/anstapnever/status/2125334916305231885)

<picture>
  <source type="image/webp" srcset="previews/2125334916305231885.webp">
  <img src="previews/2125334916305231885.gif" width="864" alt="《One Sweep》78 秒 Three.js 动画 · 视频节选">
</picture>

### 《Claude Pelican 1》仿发布片

原帖写 5.6/6，版本不明确。片中模仿官方发布的 Claude Pelican 1 本身是虚构模型。

作者　kirill sh（shneural）　·　原帖　[x.com/shneural/status/2125658847323017291](https://x.com/shneural/status/2125658847323017291)

<picture>
  <source type="image/webp" srcset="previews/2125658847323017291.webp">
  <img src="previews/2125658847323017291.gif" width="864" alt="《Claude Pelican 1》仿发布片 · 视频节选">
</picture>

### 第一人称草地场景

原作者最初称是 5.6，后来表示也可能是 Fable 5.5 或别的模型。

作者　J A Z I I（notjazii）　·　原帖　[x.com/notjazii/status/2125583440859037877](https://x.com/notjazii/status/2125583440859037877)

<picture>
  <source type="image/webp" srcset="previews/2125583440859037877.webp">
  <img src="previews/2125583440859037877.gif" width="864" alt="第一人称草地场景 · 视频节选">
</picture>

### 只标为 Opus-Next 的活动网站

作者只用了 Opus-Next 标签，不能与 5.6 等同。

作者　Nikita（fluxxrider）　·　原帖　[x.com/fluxxrider/status/2126404452106285563](https://x.com/fluxxrider/status/2126404452106285563)

<picture>
  <source type="image/webp" srcset="previews/2126404452106285563.webp">
  <img src="previews/2126404452106285563.gif" width="864" alt="只标为 Opus-Next 的活动网站 · 归档网页实录">
</picture>

### Andrew 的未明确型号原帖

作者没有确定使用的是 Opus 还是 Fable。

作者　AndrewOnXYZ　·　原帖　[x.com/AndrewOnXYZ/status/2119109057046892802](https://x.com/AndrewOnXYZ/status/2119109057046892802)

<picture>
  <source type="image/webp" srcset="previews/2119109057046892802.webp">
  <img src="previews/2119109057046892802.gif" width="864" alt="Andrew 的未明确型号原帖 · 视频节选">
</picture>

### 互动演示《The Last Boring Slide》的引用帖

展示的是 X 用户 fluxxrider 的同一份演示，没有另做一份。

作者　Chetaslua　·　原帖　[x.com/chetaslua/status/2125910807943037163](https://x.com/chetaslua/status/2125910807943037163)

<picture>
  <source type="image/webp" srcset="previews/2125910807943037163.webp">
  <img src="previews/2125910807943037163.gif" width="648" alt="互动演示《The Last Boring Slide》的引用帖 · 视频节选">
</picture>

### 海上救援直升机对照的重传

与 X 用户 pr0mptcat 更早发出的直升机对照逐帧对上，虽然重传后媒体 ID 不同。

作者　Klonzu　·　原帖　[x.com/Klonzu/status/2126724878908760221](https://x.com/Klonzu/status/2126724878908760221)

<picture>
  <source type="image/webp" srcset="previews/2126724878908760221.webp">
  <img src="previews/2126724878908760221.gif" width="641" alt="海上救援直升机对照的重传 · 视频节选">
</picture>

### 11 月 30 日模型对照重传一

X 用户 RealFedeURU 使用了其他作者原帖的媒体，本帖不是独立制作记录。 画面取自 pr0mptcat 发布的原帖。

作者　Fede(URU) 🇺🇾（RealFedeURU）　·　原帖　[x.com/RealFedeURU/status/2127191280224731576](https://x.com/RealFedeURU/status/2127191280224731576)

<picture>
  <source type="image/webp" srcset="previews/2126790233543123361.webp">
  <img src="previews/2126790233543123361.gif" width="641" alt="11 月 30 日模型对照重传一 · 视频节选">
</picture>

### 11 月 30 日模型对照重传二

X 用户 RealFedeURU 使用了其他作者原帖的媒体，本帖不是独立制作记录。 画面取自 pr0mptcat 发布的原帖。

作者　Fede(URU) 🇺🇾（RealFedeURU）　·　原帖　[x.com/RealFedeURU/status/2127189701186769027](https://x.com/RealFedeURU/status/2127189701186769027)

<picture>
  <source type="image/webp" srcset="previews/2127084673738133825.webp">
  <img src="previews/2127084673738133825.gif" width="641" alt="11 月 30 日模型对照重传二 · 视频节选">
</picture>

### 11 月 30 日模型对照重传三

X 用户 RealFedeURU 使用了其他作者原帖的媒体，本帖不是独立制作记录。 画面取自 N1njaCodex 发布的原帖。

作者　Fede(URU) 🇺🇾（RealFedeURU）　·　原帖　[x.com/RealFedeURU/status/2127189799077314671](https://x.com/RealFedeURU/status/2127189799077314671)

<picture>
  <source type="image/webp" srcset="previews/2127189799077314671.webp">
  <img src="previews/2127189799077314671.gif" width="864" alt="11 月 30 日模型对照重传三 · 视频节选">
</picture>

### 飞船素材原帖

背后的运行者和模型没有从帖子中核实，不能作为新版模型独立案例。

作者　NinjaCodex（N1njaCodex）　·　原帖　[x.com/N1njaCodex/status/2126727842767540693](https://x.com/N1njaCodex/status/2126727842767540693)

<picture>
  <source type="image/webp" srcset="previews/2127189799077314671.webp">
  <img src="previews/2127189799077314671.gif" width="864" alt="飞船素材原帖 · 视频节选">
</picture>

### VoxelBench 榜单流传帖

榜单不是该发帖人发布的创作，未计入作品案例。 下图依次展示原图全貌与局部。

作者　Ananth（Ananth7e）　·　原帖　[x.com/Ananth7e/status/2126748393070575687](https://x.com/Ananth7e/status/2126748393070575687)

<picture>
  <source type="image/webp" srcset="previews/2126748393070575687.webp">
  <img src="previews/2126748393070575687.gif" width="864" alt="VoxelBench 榜单流传帖 · 原图局部放大">
</picture>

### 缺少署名的模型对照

对照贴没有一手制作归因，不计作创作案例。

作者　AI Desk（theaidesk\_）　·　原帖　[x.com/theaidesk_/status/2125972266273943911](https://x.com/theaidesk_/status/2125972266273943911)

<picture>
  <source type="image/webp" srcset="previews/2125972266273943911.webp">
  <img src="previews/2125972266273943911.gif" width="864" alt="缺少署名的模型对照 · 视频节选">
</picture>

### 《The City Stands Up》原帖

X 帖归于 5.6／Next，作者仓库写 Opus 5.5，最终仓库版的声音和片尾又经过迭代。

作者　Rez（RezAIT00）　·　原帖　[x.com/RezAIT00/status/2125584762710466881](https://x.com/RezAIT00/status/2125584762710466881)

<picture>
  <source type="image/webp" srcset="previews/2125584762710466881.webp">
  <img src="previews/2125584762710466881.gif" width="864" alt="《The City Stands Up》原帖 · 视频节选">
</picture>

### 《Opus Creates》原帖

X 帖归于 5.6／Next，公开记录只证明请求 claude-opus-5-5，没有记录实际提供服务的模型。

作者　Rez（RezAIT00）　·　原帖　[x.com/RezAIT00/status/2125766502985224495](https://x.com/RezAIT00/status/2125766502985224495)

<picture>
  <source type="image/webp" srcset="previews/2125766502985224495.webp">
  <img src="previews/2125766502985224495.gif" width="864" alt="《Opus Creates》原帖 · 视频节选">
</picture>

## Opus 5.5 对照

### 代码复刻 Kurzgesagt 风格讲解片

用 Opus 5.5 + HyperFrames Studio、全程代码复刻 Kurzgesagt 风格的约 11 分钟讲解片（作者称约 2 小时内完成）

作者　Miao Yang（WaterrrMiao）　·　原帖　[x.com/WaterrrMiao/status/2114585876160455057](https://x.com/WaterrrMiao/status/2114585876160455057)

<picture>
  <source type="image/webp" srcset="previews/2114585876160455057.webp">
  <img src="previews/2114585876160455057.gif" width="648" alt="代码复刻 Kurzgesagt 风格讲解片 · 视频节选">
</picture>

### GPT-6 Astra 与 Opus 5.5 的同提示词对照

同一提示词对比 GPT-6 Astra 与 Claude Opus 5.5 的生成结果（附演示）

作者　Viktor Oddy（viktoroddy）　·　原帖　[x.com/viktoroddy/status/2106324239121100905](https://x.com/viktoroddy/status/2106324239121100905)

<picture>
  <source type="image/webp" srcset="previews/2106324239121100905.webp">
  <img src="previews/2106324239121100905.gif" width="564" alt="GPT-6 Astra 与 Opus 5.5 的同提示词对照 · 视频节选">
</picture>

### 三款模型的纯代码飞机场景

无预制 3D 资产、纯代码生成的飞机场景：对比 Opus 5.5、Gemini 4 Neon、GPT-6.2 Astra（帖内给出大致 API 成本）

作者　Ivana（ivanainai）　·　原帖　[x.com/ivanainai/status/2123507543544680797](https://x.com/ivanainai/status/2123507543544680797)

<picture>
  <source type="image/webp" srcset="previews/2123507543544680797.webp">
  <img src="previews/2123507543544680797.gif" width="450" alt="三款模型的纯代码飞机场景 · 视频节选">
</picture>

### 森林里漫步的鹿

森林里漫步的鹿：Tripo API 负责角色生成，Claude Opus 5.5 编写可交互环境，约 1 小时 vibe coded。

作者　Tripo（tripoai）　·　原帖　[x.com/tripoai/status/2111109914055803222](https://x.com/tripoai/status/2111109914055803222)

<picture>
  <source type="image/webp" srcset="previews/2111109914055803222.webp">
  <img src="previews/2111109914055803222.gif" width="864" alt="森林里漫步的鹿 · 视频节选">
</picture>

### Three.js 三维场景对照

Claude Opus 5.5 对 GPT-6 Astra 的 Three.js 三维场景对比（帖内写了耗时与费用）

作者　Tony（EnvolDev）　·　原帖　[x.com/EnvolDev/status/2119527377109672111](https://x.com/EnvolDev/status/2119527377109672111)

<picture>
  <source type="image/webp" srcset="previews/2119527377109672111.webp">
  <img src="previews/2119527377109672111.gif" width="800" alt="Three.js 三维场景对照 · 视频节选">
</picture>

### 视频制作教程与演示

作者用 Opus 5.5 做了一批视频并写成教程，连讲解视频本身也是用 Opus 5.5 做的。

作者　陆三金（threeaus）　·　原帖　[x.com/threeaus/status/2105311415636836842](https://x.com/threeaus/status/2105311415636836842)

<picture>
  <source type="image/webp" srcset="previews/2105311415636836842.webp">
  <img src="previews/2105311415636836842.gif" width="450" alt="视频制作教程与演示 · 视频节选">
</picture>

### Trick or Treat 三维场景

受 Shirota 启发的 Trick or Treat 场景，用 Claude Opus 5.5 + Three.js 制作。

作者　Techartist（techartist\_）　·　原帖　[x.com/techartist_/status/2116566493999792324](https://x.com/techartist_/status/2116566493999792324)

<picture>
  <source type="image/webp" srcset="previews/2116566493999792324.webp">
  <img src="previews/2116566493999792324.gif" width="864" alt="Trick or Treat 三维场景 · 视频节选">
</picture>

### Higgsfield 宇宙场景

只用一条提示词、用 Claude Opus 5.5 vibe coded 出的 Higgsfield 宇宙场景。

作者　Higgsfield AI 🧩（higgsfield\_ai）　·　原帖　[x.com/higgsfield_ai/status/2102572196623487072](https://x.com/higgsfield_ai/status/2102572196623487072)

<picture>
  <source type="image/webp" srcset="previews/2102572196623487072.webp">
  <img src="previews/2102572196623487072.gif" width="864" alt="Higgsfield 宇宙场景 · 视频节选">
</picture>

### SkillSync 介绍视频

用 Opus 5.5 和预先保存的 Paper Trails skill 制作的 SkillSync 介绍视频。

作者　Haleemah（Haleeeemahh）　·　原帖　[x.com/Haleeeemahh/status/2125269438115012808](https://x.com/Haleeeemahh/status/2125269438115012808)

<picture>
  <source type="image/webp" srcset="previews/2125269438115012808.webp">
  <img src="previews/2125269438115012808.gif" width="864" alt="SkillSync 介绍视频 · 视频节选">
</picture>

### Obsidian 模板 Logo 动画

用 Opus 5.5 + Blender 为自己的 Obsidian 模板 Logo 做的小动画（作者称改了 82 次，并非 one-shot）

作者　二一的笔记（eryidebiji）　·　原帖　[x.com/eryidebiji/status/2105227570862284961](https://x.com/eryidebiji/status/2105227570862284961)

<picture>
  <source type="image/webp" srcset="previews/2105227570862284961.webp">
  <img src="previews/2105227570862284961.gif" width="864" alt="Obsidian 模板 Logo 动画 · 视频节选">
</picture>

### 用实测人口数据生成随机眼睛

基于实测人口数据、可用按钮随机生成的眼睛；Three.js + Claude Opus 5.5，161 次提交、4455 行 GLSL。

作者　Gianluca Lomarco（\_\_rockbiter）　·　原帖　[x.com/__rockbiter/status/2114728309661851962](https://x.com/__rockbiter/status/2114728309661851962)

<picture>
  <source type="image/webp" srcset="previews/2114728309661851962.webp">
  <img src="previews/2114728309661851962.gif" width="864" alt="用实测人口数据生成随机眼睛 · 归档网页实录">
</picture>

### 账号解封失败的故事视频

用 Opus 5.5 做的账号解封失败故事视频（作者称下午就做完，对比此前用 Codex 迭代三天）

作者　岚叔（lanshu）　·　原帖　[x.com/lanshu/status/2111659007564026121](https://x.com/lanshu/status/2111659007564026121)

<picture>
  <source type="image/webp" srcset="previews/2111659007564026121.webp">
  <img src="previews/2111659007564026121.gif" width="864" alt="账号解封失败的故事视频 · 视频节选">
</picture>

### 爱国者 PAC-3 内部结构动画

用代码（无现成 3D 文件）拆解的爱国者 PAC-3 拦截弹内部结构。

作者　Kursor（kursormaxx）　·　原帖　[x.com/kursormaxx/status/2121662880802046398](https://x.com/kursormaxx/status/2121662880802046398)

<picture>
  <source type="image/webp" srcset="previews/2121662880802046398.webp">
  <img src="previews/2121662880802046398.gif" width="864" alt="爱国者 PAC-3 内部结构动画 · 视频节选">
</picture>

### 《雪人》三十周年纪念 MV

范晓萱《雪人》三十周年纪念 MV：让 Claude Opus 5.5 写 Three.js，逐帧渲染，没有实拍。

作者　爆裂队长NEXT（thinkszyg）　·　原帖　[x.com/thinkszyg/status/2117826069101502661](https://x.com/thinkszyg/status/2117826069101502661)

<picture>
  <source type="image/webp" srcset="previews/2117826069101502661.webp">
  <img src="previews/2117826069101502661.gif" width="648" alt="《雪人》三十周年纪念 MV · 视频节选">
</picture>

### 三维海岛世界

约 3 小时用 Claude Opus 5.5 + Three.js 搭建的三维海岛世界（海浪、村庄、帆船等） 下图轮播原帖图片。

作者　Hasibul Hasan（hasibdreamer35）　·　原帖　[x.com/hasibdreamer35/status/2116002264460705897](https://x.com/hasibdreamer35/status/2116002264460705897)

<picture>
  <source type="image/webp" srcset="previews/2116002264460705897.webp">
  <img src="previews/2116002264460705897.gif" width="864" alt="三维海岛世界 · 原图轮播">
</picture>

### Glasswood 玻璃森林

Glasswood：可交互的玻璃森林，按住吸气、松开让光波穿过树木；作者称 one-shot。

作者　Dad Who Builds 👨‍💻🚀（DadWhoBuilds）　·　原帖　[x.com/DadWhoBuilds/status/2120720293417431310](https://x.com/DadWhoBuilds/status/2120720293417431310)

<picture>
  <source type="image/webp" srcset="previews/2120720293417431310.webp">
  <img src="previews/2120720293417431310.gif" width="864" alt="Glasswood 玻璃森林 · 视频节选">
</picture>

### Roblox Simulator

用 Claude Opus 5.5 vibe coded 的 Roblox Simulator（动物和蛋素材包除外），作者称 3 天发布。

作者　killah（killahdev）　·　原帖　[x.com/killahdev/status/2114173223281783215](https://x.com/killahdev/status/2114173223281783215)

<picture>
  <source type="image/webp" srcset="previews/2114173223281783215.webp">
  <img src="previews/2114173223281783215.gif" width="864" alt="Roblox Simulator · 视频节选">
</picture>

### 赛博朋克肉鸽射击游戏

赛博朋克肉鸽射击游戏：Claude Opus 5.5 在 Claude Code 里经 MCP 调用 Meshy、Blender、ElevenLabs、Unity，从概念图做到可玩的 Windows 构建。

作者　VORTEX: AI Bros & AI Arena, Peak AI Buzz（VORTEX\_Promos）　·　原帖　[x.com/VORTEX_Promos/status/2103622389573505119](https://x.com/VORTEX_Promos/status/2103622389573505119)

<picture>
  <source type="image/webp" srcset="previews/2103622389573505119.webp">
  <img src="previews/2103622389573505119.gif" width="648" alt="赛博朋克肉鸽射击游戏 · 视频节选">
</picture>

### Splatoon 风格的游戏与画廊

用 Claude Opus 5.5 做的 Splatoon 风格游戏与画廊，作者称将开源。 下图轮播原帖图片。

作者　Jayden Davis（JaydenDavisNC）　·　原帖　[x.com/JaydenDavisNC/status/2103669818926961133](https://x.com/JaydenDavisNC/status/2103669818926961133)

<picture>
  <source type="image/webp" srcset="previews/2103669818926961133.webp">
  <img src="previews/2103669818926961133.gif" width="864" alt="Splatoon 风格的游戏与画廊 · 原图轮播">
</picture>

### 单 HTML 的可玩 3D 动漫 TPS

36 小时做出的可玩 3D 动漫 TPS，整个游戏打成一个 33 MB 离线 HTML；工具栈为 Fable 5.2 + Opus 5.5 + Tripo + Blender + GPT Image + Suno + Three.js，并非只用 Opus 5.5。

作者　Nenly（Nenlyonis）　·　原帖　[x.com/Nenlyonis/status/2121562182613967082](https://x.com/Nenlyonis/status/2121562182613967082)

<picture>
  <source type="image/webp" srcset="previews/2121562182613967082.webp">
  <img src="previews/2121562182613967082.gif" width="648" alt="单 HTML 的可玩 3D 动漫 TPS · 视频节选">
</picture>

### 可玩 3D 游戏原型

可玩 3D 游戏：绑定、动画和房间为代码生成，模型来自 Tripo；作者写了 2 天、31 次 Claude Code 会话。

作者　Kensei（0xKense1）　·　原帖　[x.com/0xKense1/status/2112619752606642371](https://x.com/0xKense1/status/2112619752606642371)

<picture>
  <source type="image/webp" srcset="previews/2112619752606642371.webp">
  <img src="previews/2112619752606642371.gif" width="864" alt="可玩 3D 游戏原型 · 视频节选">
</picture>

### SKYSHARD 可玩 3D 游戏

SKYSHARD：约 3 小时用 Three.js 和 Claude Opus 5.5 做的可玩 3D 游戏，帖内附试玩和源码链接。 下图依次展示原图全貌与局部。

作者　Hasibul Hasan（hasibdreamer35）　·　原帖　[x.com/hasibdreamer35/status/2116099540155768870](https://x.com/hasibdreamer35/status/2116099540155768870)

<picture>
  <source type="image/webp" srcset="previews/2116099540155768870.webp">
  <img src="previews/2116099540155768870.gif" width="864" alt="SKYSHARD 可玩 3D 游戏 · 原图局部放大">
</picture>

### 纯代码手机游戏

手机游戏：代码由 Claude Opus 5.5 完成，语音和音效用 ElevenLabs，无游戏引擎和付费素材。

作者　SoloTech（solotechdev）　·　原帖　[x.com/solotechdev/status/2113321891322548580](https://x.com/solotechdev/status/2113321891322548580)

<picture>
  <source type="image/webp" srcset="previews/2113321891322548580.webp">
  <img src="previews/2113321891322548580.gif" width="864" alt="纯代码手机游戏 · 视频节选">
</picture>

### Pele 库的 JavaScript 图解

用 JavaScript 在 Pele 库上绘制的图表 / 图解，Made with Claude Opus 5.5。 下图轮播原帖图片。

作者　Kevin Ngo（kevin\_t\_ngo）　·　原帖　[x.com/kevin_t_ngo/status/2114055708937421113](https://x.com/kevin_t_ngo/status/2114055708937421113)

<picture>
  <source type="image/webp" srcset="previews/2114055708937421113.webp">
  <img src="previews/2114055708937421113.gif" width="800" alt="Pele 库的 JavaScript 图解 · 原图轮播">
</picture>

### 像素风互动作品集

可交互的像素风作品集网站（蝴蝶与花），made with Claude Opus 5.5。

作者　Ann Nguyen（ann\_nnng）　·　原帖　[x.com/ann_nnng/status/2114717745443127698](https://x.com/ann_nnng/status/2114717745443127698)

<picture>
  <source type="image/webp" srcset="previews/2114717745443127698.webp">
  <img src="previews/2114717745443127698.gif" width="864" alt="像素风互动作品集 · 视频节选">
</picture>

### Roblox 缩略图网站

用 Claude Opus 5.5 vibe coded 的 Roblox 缩略图网站，作者称约 2 天。

作者　breakingblox（imbreakingblox）　·　原帖　[x.com/imbreakingblox/status/2114542002142617626](https://x.com/imbreakingblox/status/2114542002142617626)

<picture>
  <source type="image/webp" srcset="previews/2114542002142617626.webp">
  <img src="previews/2114542002142617626.gif" width="864" alt="Roblox 缩略图网站 · 视频节选">
</picture>

### Mesa AI 的首页主视觉

Mesa AI 的 Hero 区块：Figma + Claude Opus 5.5，背景另用 nano banana 2.1。 下图依次展示原图全貌与局部。

作者　Hassan（uixhassan）　·　原帖　[x.com/uixhassan/status/2114686833783382332](https://x.com/uixhassan/status/2114686833783382332)

<picture>
  <source type="image/webp" srcset="previews/2114686833783382332.webp">
  <img src="previews/2114686833783382332.gif" width="864" alt="Mesa AI 的首页主视觉 · 原图局部放大">
</picture>

### 科技公司官网

作者自己的科技公司官网：Claude Opus 5.5 + Three.js + Lenis。

作者　Kelvin Omoluyi (A Creative Developer)（KelvinOmoluyi）　·　原帖　[x.com/KelvinOmoluyi/status/2119524077131981010](https://x.com/KelvinOmoluyi/status/2119524077131981010)

<picture>
  <source type="image/webp" srcset="previews/2119524077131981010.webp">
  <img src="previews/2119524077131981010.gif" width="864" alt="科技公司官网 · 视频节选">
</picture>

### 卡路里追踪应用

自己 vibe coded 的卡路里追踪应用，用来替代付费软件。 下图依次展示原图全貌与局部。

作者　Wes Winder（weswinder）　·　原帖　[x.com/weswinder/status/2120140801619493000](https://x.com/weswinder/status/2120140801619493000)

<picture>
  <source type="image/webp" srcset="previews/2120140801619493000.webp">
  <img src="previews/2120140801619493000.gif" width="391" alt="卡路里追踪应用 · 原图局部放大">
</picture>

### Jotseed 想法管理应用

Jotseed：每日想法管理应用，Made with Claude Opus 5.5。

作者　Tirtha Sarker（tirthaexe）　·　原帖　[x.com/tirthaexe/status/2106296299129823630](https://x.com/tirthaexe/status/2106296299129823630)

<picture>
  <source type="image/webp" srcset="previews/2106296299129823630.webp">
  <img src="previews/2106296299129823630.gif" width="864" alt="Jotseed 想法管理应用 · 视频节选">
</picture>

### 网页实时重设计浏览器扩展

基于 Claude Code CLI 的浏览器扩展：用 Opus 5.5 在任意网页上实时重设计，后开源。

作者　Codez（0xCodez）　·　原帖　[x.com/0xCodez/status/2118469887941030027](https://x.com/0xCodez/status/2118469887941030027)

<picture>
  <source type="image/webp" srcset="previews/2118469887941030027.webp">
  <img src="previews/2118469887941030027.gif" width="864" alt="网页实时重设计浏览器扩展 · 视频节选">
</picture>

### 自动调音插件

用 Opus 5.5 one-shot 做的自动调音（autotune）插件，并与音乐人一起继续打磨。 下图依次展示原图全貌与局部。

作者　Michael Schuier（MichaelSchuier）　·　原帖　[x.com/MichaelSchuier/status/2115754048229933545](https://x.com/MichaelSchuier/status/2115754048229933545)

<picture>
  <source type="image/webp" srcset="previews/2115754048229933545.webp">
  <img src="previews/2115754048229933545.gif" width="864" alt="自动调音插件 · 原图局部放大">
</picture>

### 箔压风格卡片

用 Claude Opus 5.5 做的箔压风格卡片。

作者　Ann Nguyen（ann\_nnng）　·　原帖　[x.com/ann_nnng/status/2106020945462984798](https://x.com/ann_nnng/status/2106020945462984798)

<picture>
  <source type="image/webp" srcset="previews/2106020945462984798.webp">
  <img src="previews/2106020945462984798.gif" width="864" alt="箔压风格卡片 · 视频节选">
</picture>

### 万圣节贴纸包

用 Claude Opus 5.5 做的万圣节贴纸包。

作者　Ann Nguyen（ann\_nnng）　·　原帖　[x.com/ann_nnng/status/2116468079794545038](https://x.com/ann_nnng/status/2116468079794545038)

<picture>
  <source type="image/webp" srcset="previews/2116468079794545038.webp">
  <img src="previews/2116468079794545038.gif" width="864" alt="万圣节贴纸包 · 视频节选">
</picture>

### One Must Fall 2097 粉丝作品

为 One Must Fall 2097 粉丝制作的作品（正文只写 Made with Claude Opus 5.5，未写明是动画、页面还是其他媒介）

作者　Jared Woodruff（WoodruffJared）　·　原帖　[x.com/WoodruffJared/status/2105880513190007109](https://x.com/WoodruffJared/status/2105880513190007109)

<picture>
  <source type="image/webp" srcset="previews/2105880513190007109.webp">
  <img src="previews/2105880513190007109.gif" width="864" alt="One Must Fall 2097 粉丝作品 · 视频节选">
</picture>

### 万圣节主题作品

万圣节主题作品，Made with Claude Opus 5.5（正文未展开具体形态）

作者　DreW（devteamdrew）　·　原帖　[x.com/devteamdrew/status/2116638949120647406](https://x.com/devteamdrew/status/2116638949120647406)

<picture>
  <source type="image/webp" srcset="previews/2116638949120647406.webp">
  <img src="previews/2116638949120647406.gif" width="800" alt="万圣节主题作品 · 视频节选">
</picture>

### Joy of Building

Joy of Building，Made with Claude Opus 5.5（正文未展开具体形态）

作者　Tirtha Sarker（tirthaexe）　·　原帖　[x.com/tirthaexe/status/2105654031570059335](https://x.com/tirthaexe/status/2105654031570059335)

<picture>
  <source type="image/webp" srcset="previews/2105654031570059335.webp">
  <img src="previews/2105654031570059335.gif" width="800" alt="Joy of Building · 视频节选">
</picture>

### 纸船 The Paper Boat

纸船 The Paper Boat，made with Claude Opus 5.5（正文未展开具体形态）

作者　Tirtha Sarker（tirthaexe）　·　原帖　[x.com/tirthaexe/status/2105398864652202332](https://x.com/tirthaexe/status/2105398864652202332)

<picture>
  <source type="image/webp" srcset="previews/2105398864652202332.webp">
  <img src="previews/2105398864652202332.gif" width="864" alt="纸船 The Paper Boat · 视频节选">
</picture>

### Does God answer back?

Does God answer back? Made with Claude Opus 5.5（正文未展开具体形态）

作者　Bennett Waisbren（BennettWaisbren）　·　原帖　[x.com/BennettWaisbren/status/2106123747036102812](https://x.com/BennettWaisbren/status/2106123747036102812)

<picture>
  <source type="image/webp" srcset="previews/2106123747036102812.webp">
  <img src="previews/2106123747036102812.gif" width="451" alt="Does God answer back? · 视频节选">
</picture>

## 补充引用

### 《海贼王》作者更正

原帖标题误称《一拳超人》，作者回复确认画面所指的是《海贼王》。 下方动图展示这条回复所指的作品。

作者　Chetaslua　·　原帖　[x.com/chetaslua/status/2125595392276607315](https://x.com/chetaslua/status/2125595392276607315)

<picture>
  <source type="image/webp" srcset="previews/2125590864043082001.webp">
  <img src="previews/2125590864043082001.gif" width="864" alt="《海贼王》纯代码动画 · 视频节选">
</picture>

### 《The Last Boring Slide》作者提示词

作者在回复补充提示词及自述的 xhigh 路由情况。不是一件单独作品。 下方动图展示这条回复所指的作品。

作者　Nikita（fluxxrider）　·　原帖　[x.com/fluxxrider/status/2125701190872915996](https://x.com/fluxxrider/status/2125701190872915996)

<picture>
  <source type="image/webp" srcset="previews/2125622238481371372.webp">
  <img src="previews/2125622238481371372.gif" width="864" alt="《The Last Boring Slide》互动演示 · 归档网页实录">
</picture>

### 《We Taught Sand to Talk》作者提示词

回复贴出了互动演示的单页 HTML 提示词，提示词中出现 5.5。未获得可验证的后台模型 ID。 下方动图展示这条回复所指的作品。

作者　Jay Patel（jayypatel18）　·　原帖　[x.com/jayypatel18/status/2126678247375307243](https://x.com/jayypatel18/status/2126678247375307243)

<picture>
  <source type="image/webp" srcset="previews/2126678246100234372.webp">
  <img src="previews/2126678246100234372.gif" width="864" alt="《We Taught Sand to Talk》互动演示 · 归档网页实录">
</picture>

### 写实 3D 龙的动画后续

同作者的动画后续，归于原帖展示的同一件作品，不重复计数。

作者　Elias（Herolias）　·　原帖　[x.com/Herolias/status/2125559502317461706](https://x.com/Herolias/status/2125559502317461706)

<picture>
  <source type="image/webp" srcset="previews/2125559502317461706.webp">
  <img src="previews/2125559502317461706.gif" width="864" alt="写实 3D 龙的动画后续 · 视频节选">
</picture>

### Minecraft Clone 原作者作品回复

原作者测试串内的作品回复，帮助确认被其他账号转述的同一原型来源。 下图轮播原帖图片。

作者　Elias（Herolias）　·　原帖　[x.com/Herolias/status/2125203950232363354](https://x.com/Herolias/status/2125203950232363354)

<picture>
  <source type="image/webp" srcset="previews/2125203950232363354.webp">
  <img src="previews/2125203950232363354.gif" width="864" alt="Minecraft Clone 原作者作品回复 · 原图轮播">
</picture>

### 《The Last Page》路由说明与截图

作者用截图说明路由。画面标的是 Opus 5.5 Extra 前端标签，不能用来确认后台服务模型。 下图依次展示原图全貌与局部。

作者　Chetaslua　·　原帖　[x.com/chetaslua/status/2125226218362663193](https://x.com/chetaslua/status/2125226218362663193)

<picture>
  <source type="image/webp" srcset="previews/2125226218362663193.webp">
  <img src="previews/2125226218362663193.gif" width="864" alt="《The Last Page》路由说明与截图 · 原图局部放大">
</picture>

### 《The Last Page》更早同主题版本

有更早发布的同主题作品，但报告未把它认作相同视频。

作者　Chetaslua　·　原帖　[x.com/chetaslua/status/2117224839010459987](https://x.com/chetaslua/status/2117224839010459987)

<picture>
  <source type="image/webp" srcset="previews/2117224839010459987.webp">
  <img src="previews/2117224839010459987.gif" width="864" alt="《The Last Page》更早同主题版本 · 视频节选">
</picture>

### Fable 5.2《Daisy Bell》

《bide / Danny Boy》旧帖引用的另一首歌、另一支片，不是 Opus 5.6 案例。

作者　Chetaslua　·　原帖　[x.com/chetaslua/status/2124226316753162597](https://x.com/chetaslua/status/2124226316753162597)

<picture>
  <source type="image/webp" srcset="previews/2124226316753162597.webp">
  <img src="previews/2124226316753162597.gif" width="864" alt="Fable 5.2《Daisy Bell》 · 视频节选">
</picture>

## 仅有原帖链接的两条记录

- 三维无人机拆解动画 · nash9\_09 · [x.com/nash9_09/status/2122306022949957845](https://x.com/nash9_09/status/2122306022949957845)
- Windows 11 多设备切换方案 · PCMag · [x.com/PCMag/status/2109013686203408655](https://x.com/PCMag/status/2109013686203408655)

## 调研资料

[调研报告](report.md) · [逐帖归档清单](ARCHIVE.md) · [HTML 索引](opus56-archive.html) · [机器可读索引](archive-index.json)

报告更新于 2026 年 11 月 30 日。完整索引共 132 条帖文，其中 62 条正文、41 条 Opus 5.5 对照、21 条存疑或排除，另有 8 条补充引用。
