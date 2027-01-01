# 暮灯 · 蛾类采集师

以一张新绘制的独立立绘为唯一造型输入。具体像素由人工判断后编入 draw.cjs，脚本仅从空白 Classic 四像素臂图谱开始，不读取旧角色。代码复现的是已做出的选择，换一张图仍需要重新判读和绘制。

在仓库根目录使用 Node.js 20 或更高版本。在空输出目录中运行以下命令。

    npm install --prefix tools/skin-kit
    npm test --prefix tools/skin-kit
    node skins/examples/vesper/draw.cjs
    node skins/examples/vesper/verify.cjs
    node tools/skin-kit/skin.cjs studio skins/examples/vesper/rounds/L11-build vesper.html 第01稿 4 skins/examples/vesper/rounds/L1.png 第05稿 4 skins/examples/vesper/rounds/L5.png

在浏览器打开 vesper.html。主皮肤为 rounds/L11.png，原始分层与四件可拆物在 rounds/L11.json。不要覆盖修改过的稿件。要重画时另存目录。试穿页提供的是关节与视角模拟。

## 选择过程

| 稿次 | 正面之外的判断 |
|---|---|
| 01–02 | 金色像眼下两点亮泪。把虹膜从头部外层退回面部，把外层给卷发。 |
| 03–04 | 绿披风改成斜落的翅片。右腕原先是金线绕一圈，第一人称像条纹，改为露掌的绿腕甲。 |
| 05 | 反向试验，把花纹完整铺回。肩花和胸口在静止时相接，举臂后花纹像一枚过亮的袖章。 |
| 06–07 | 回退肩花，保留 05 的腕甲。翅眼只依附躯干，肩袖只保留完整的小纹样。收短胸前吊坠。 |
| 08–09 | 并腿时的暗块拆成两束裤褶。居中的眼斑太像靶心，改回偏心。 |
| 10–11 | 腰灯提到躯干末端，缩小带扣的高光。相比 09 仅躯干外层正面与右侧变化。 |

能迁移的是判断穿戴关系、用抬臂反证、拆开局部取舍。深色卷发仍弱于原画的轮廓，绿披风没有独立摆动。标准两层贴图无法保留外扩的长摆。单个新角色只说明这套方法值得再用。
