# 小白 A4L：重建依据与验收规范

2026-10-04。本轮为资料核查与方法纠正，不是新版模型交付。已将未经验证的第二轮曲面试改移回工作草稿；现有预览仍为已被否定的第一版。

## 结论

第一版的问题在建模方法与参考验证，不是渲染参数。后续保留 360° 查看器，车身网格按参考约束重新制作。选择成熟的汽车细分曲面流程；优先评估有明确授权、代际正确的现成 B8 网格。若基础资产不合适，使用经照片校准的低密度控制网格建立基础曲面，再细分和拆件。不能把“网格加密”“平滑法线”当成外形准确。

这里没有声称读完收费课程、取得原厂 CAD，或完成工业 Class-A 曲面。阅读范围为下列公开官方文档、课程作者公开方法说明、原厂资料镜像及实车照片。

## 1. 成熟做法，以及对本项目的具体影响

| 环节 | 查证依据 | 本项目的执行要求 |
|---|---|---|
| 参考校准 | fSpy 官方文档说明通过消失点估计照片的焦距、方向和位置 | 同一车体坐标、轮心和尺寸约束下，分别匹配照片相机。不可把斜拍直接当正视图，也不能靠修改车体去抵消相机错误。汽车曲线不能冒充平行直线；选取可信场景线，结合其他照片复核。 |
| 基础曲面 | Blender 官方 Subdivision Surface 文档区分真实几何细分与 Smooth Shading；Catmull–Clark 改变形体，Simple 主要加密 | 使用可编辑控制网格；先确定机盖冠部、翼子板、肩线、车顶及尾部轮廓。不能只给现有方形面增加细分数量。 |
| 拆件与细节 | CG Masters 作者公开的 Guide Mesh 方法：以独立参考网格维护曲率，降低开孔和拆面破坏反射的风险；Blender Shrinkwrap 文档解释贴合机制 | 先建立连续参考曲面，再做车门、机盖、灯口和缝隙。贴合只是工具，不能替代正确的参考曲面。未购买或观看其完整收费课程，不冒称已掌握课程全部技巧。 |
| 曲面检查 | Autodesk Alias 官方资料要求结合边界连续性、截面和高光流动评价曲面 | 灰模、窄条反射光、多个角度都检查。车身设计折线应保留；非设计位置的折痕、鼓包和凹陷必须修正。模型车借鉴这一检验原则，不宣称满足汽车量产 Class-A 工程公差。 |
| 小零件 | 实车照片、对应车系零件/维修资料 | 雨刮、灯腔、镜壳、轮毂逐件找依据。对称关系不能凭外观印象套用。 |
| 打印准备 | Formlabs 设计指南明确壁厚、细杆、凸字、间隙等依设备和材料而异 | 数字外观通过后再制作打印版本，确定比例、拆件、支撑和公差。不要直接把 GLB 当作可打印实体。 |

来源：
- [fSpy 官方相机匹配原理](https://fspy.io/basics/)
- [fSpy 源码](https://github.com/stuffmatic/fSpy)
- [Blender 官方 Subdivision Surface](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/subdivision_surface.html)
- [Blender 官方 Shrinkwrap](https://docs.blender.org/manual/en/latest/modeling/modifiers/deform/shrinkwrap.html)
- [CG Masters 作者公开的汽车建模与 Guide Mesh 方法说明](https://cgmasters.com/3d-cars-inside-and-out-in-blender/)
- [Autodesk：Understanding Class A Modeling](https://help.autodesk.com/cloudhelp/2023/ENU/Alias-Getting-Started/files/theory-builders/GUID-64611955-D2CC-44F2-98F0-D4F1FE931D8B.html)
- [Autodesk 汽车曲面教程目录：参考曲线、曲面规划、反射分析、轮拱](https://www.autodesk.com/campaigns/alias-automotive-tutorials)
- [Formlabs 设计指南](https://formlabs.com/support/Design-Specs/)：该页数字基于 Form 2、Clear Resin、100 微米层厚，不能直接套作所有机器的最低要求。

## 2. B8 与 A4L：已经确认的资料边界

已读奥迪编制的 SSP 409《Audi A4 ’08》（第三方保存的原厂文档），第 4—5 页有车型尺寸与视图。列出的标轴车长 4703 mm、宽 1826 mm、高 1427 mm、轴距 2808 mm。这不是中国 A4L 的整车尺寸，不得直接套用。

第一版采用的 A4L 4763 × 1826 × 1426 mm、轴距 2869 mm，目前来源仍是历史车型资料；旧 audi.cn 产品手册链接失效，不能标注“已取得官方 A4L 尺寸图”。即便以后取得现成标轴 B8 网格，也不能整体等比例拉长成 A4L：轮胎、灯具、车宽等不能跟着拉伸。轴间与座舱差异需要单独核对。

- [奥迪 SSP 409 原文镜像](https://www.audiclub.fi/audifinns/filedata/fetch?id=1861118)
- [此前定位的失效 Audi CN A4L 产品手册](https://www.audi.cn/etc/medialib/ngw/cn/1_0_model/pdf.Par.0011.File.pdf/a4l.pdf)

原始照片确认的目标：前期款 B8 A4L，白车，七辐银色轮毂，黑窗方案；车尾 A4L、一汽奥迪、2.0T，以及左侧双出排气。照片可见特征优先于网上通用车型图片。轮胎侧壁尺寸和不可见部位仍不编造。

## 3. 车牌：先校准图像，再核对字形

已放大原始后视照片 7142c02adc023f05b981fd9cc10d0538.jpg。牌号为“浙B·8C37M”，实拍字形与第一版普通字体明显不同。牌框是另一个独立零件；模糊的牌框小字不猜写。

全国标准信息公共服务平台登记了 GA 36—2018；该标准正文第 5.1 节及图 1规定 440 × 140 mm 号牌式样，第 6.2.1 节说明统一专用模具字符，第 7.2.1 节采用图像叠加比对字符。找到的是标准正文，不是可安装的官方字体文件。2018 版本也不能单凭车款年份就认定为这副实牌的签发版本；本项目最终外观仍以实拍为准。

执行要求：保留原图坐标和透视校正关系，校正后描轮廓，逐字叠加检查 B、8、C、3、7、M 与“浙”；字符间距、圆点、白边和牌框一起核对。检查方向，杜绝前后贴图镜像。普通 Arial、黑体或仿 DIN 均不能未经比对直接替用。

- [全国标准信息公共服务平台：GA 36—2018](https://std.samr.gov.cn/hb/search/stdHBDetailedCNF?id=8B1827F150C5BB19E05397BE0A0AB44A)
- [GA 36—2018 正文镜像](https://upload.wikimedia.org/wikipedia/commons/0/00/GA_36-2018.pdf)

## 4. 雨刮：分清停放状态与维修状态

用户明确指出实车为同向雨刮。对应 A4 Mk3 的维修资料镜像进一步指出主副驾驶刮臂长度不同，停放调整以刮片端部与风挡下沿导流板的距离为基准；其拆卸章节与维修状态不能拿来当日常停放姿态。这一资料是第三方保存的维修内容，尚未取得本车配置的原始维修文件和全部清晰图示。

执行要求：两支分别建立支点、刮臂、连接头、刮片，沿真实玻璃曲面贴伏，同向低位停放。检查前视和俯视，不使用镜像产生一对向外展开的“触角”。精确长度和支点位置需要与实车照片交叉验证，当前不写成已测量值。

- [维修内容镜像：拆装雨刮臂](https://workshop-manuals.com/audi/a4_mk3/vehicle_electrics/electrical_system/windscreen_wipe/wash_system/windscreen_wiper_system/removing_and_installing_wiper_arms/)
- [维修内容镜像：停放位置调整](https://workshop-manuals.com/audi/a4_mk3/vehicle_electrics/electrical_system/windscreen_wipe/wash_system/windscreen_wiper_system/adjusting_wiper_arms/)

## 5. 现成资产核查

Sketchfab 作者 Merc_TV 的“Audi A4 B8 2007–2015”，公开 API 显示 CC BY 4.0、可下载、794545 个面。但模型尚未取得；官方下载接口要求认证。尚未完成前期款/改款、标准轴距/长轴距、网格外形和可编辑性的检查，因此只列为候选，不能说已经找到合格基础模型。

- [模型页面](https://sketchfab.com/3d-models/audi-a4-b8-2007-2015-92c5c5ff3f624e8091d0103624257d43)
- [公开元数据](https://api.sketchfab.com/v3/models/92c5c5ff3f624e8091d0103624257d43)

未购买资产，未上传用户照片，未读取登录凭据。付费模型商品预览不能代替可编辑网格质量验证。

## 6. 下一轮必须交付的检验证据

1. **参考对齐**：至少前侧、侧面、后侧各有同机位模型与实拍叠加；轮心、车顶弧线、窗角、灯角和保险杠端点都可对照。存在遮挡和透视不确定性的位置明确标记。
2. **车身先通过**：独立灰模与条纹反射视图；检查机盖—翼子板、A柱—车顶、后翼子板—尾部连接。车身不通过，不靠车漆或铭牌掩盖。
3. **细节独立对照**：七辐轮毂、同向雨刮、蓝牌字形、前灯与格栅、尾标分别有实拍和模型近景。看不清处不凭空确定。
4. **交互与数据**：360° 可旋转、缩放，导出的 GLB 重新导入后检查外观与贴图。文件格式验证通过只证明结构有效，不证明还原准确。
5. **打印单独验收**：比例确定后检查封闭性、壁厚、薄件、装配间隙和支撑方向。雨刮、镜子、车牌可分件制作；必要时使用水贴或其他精细工艺，但须先用实际设备小样确认。

当前状态：资料与验收规范完成；车身重建、车牌复原、雨刮修正均未验收，第一版不能称为实车复刻成品。
