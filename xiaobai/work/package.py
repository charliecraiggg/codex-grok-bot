from pathlib import Path
import base64
p=Path('outputs/xiaobai-3d');s=(p/'index.html').read_text()
for f in ['vendor/three.min.js','glyphs.js','model.js','viewer.js']:
 code=(p/f).read_text().replace('</script','<\\/script');s=s.replace('<script src="'+f+'"></script>','<script>'+code+'</script>')
photos={n:'data:image/jpeg;base64,'+base64.b64encode((p/(n+'.jpg')).read_bytes()).decode() for n in ['front','side','rear']}
import json
s=s.replace('<script>/* Xiao Bai','<script>window.XIAOBAI_PHOTOS='+json.dumps(photos)+';</script><script>/* Xiao Bai')
s=s.replace('src="front.jpg"','src="'+photos['front']+'"')
Path('outputs/小白-A4L-360度预览.html').write_text(s)
(p/'README.md').write_text('''# 小白 A4L 数字模型 v0.1

这是依据车主六张实车照片制作的首轮外观数字模型，目标为前期款 Audi A4L B8、白色、黑窗、七辐轮毂。不含内饰。

- 可直接双击上一级目录的「小白-A4L-360度预览.html」离线打开。
- 鼠标或手指拖动旋转，滚轮或双指缩放；支持快捷视角和自动旋转。
- 「实车对照」内可查看三个方向的实车参考。
- 「保存 3D 模型」导出 GLB，单位为米，保留独立零件、车牌贴图及凸字尾标。

## 数据边界

采用长 4763、宽 1826、高 1426、轴距 2869 mm 作为模型目标约束。附属车牌、标识与后视镜等会超出车身包络。历史参数资料支持这些尺寸，但未取得原厂工程曲面与正投影尺寸图。

定位到的官方旧产品手册：https://www.audi.cn/etc/medialib/ngw/cn/1_0_model/pdf.Par.0011.File.pdf/a4l.pdf ，2026-10-04 请求返回 404。
奥迪当年发布稿转载：https://www.audiworld.com/articles/audi-presents-long-wheelbase-a4-for-the-chinese-market/ ，搜索索引可见，正文抓取受限；说明中国长轴版及加长约60毫米。
历史车型公告报道：https://www.autohome.com.cn/news/200811/50348.html ，载有车身尺寸与轴距，属于媒体资料，不是当前官方原档。

## 还原内容及限制

车牌：浙B·8C37M。独立凸字：A4L、一汽奥迪、2.0T。七辐轮毂、四环、横条格栅、点状日行灯、投射式大灯、圆形雾灯、黑色B柱、天窗、门缝、把手、镜壳、尾灯及左侧双出排气。

不是完美复刻或打印成品：车身与灯腔曲率、轮辐精确截面、铭牌字体和实际漆色仍须进一步对照；225/55 R16 为暂定轮胎尺寸，胎侧照片尚未确认；底盘简化；车牌框小字未读清，因此未虚构。未做封闭网格、壁厚、排液、装配及打印公差验证，不应直接当作 STL 送印。

源文件：model.js（可编辑参数与零件）、glyphs.js（尾标字形轮廓）、viewer.js（本地渲染与导出）、index.html（查看界面）。
Three.js r160 MIT，来源 https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.min.js 。字体仅提取本模型所需字形轮廓，没有分发整套字体。实车照片仅用于本地个人模型对照。
''')
print('offline HTML',Path('outputs/小白-A4L-360度预览.html').stat().st_size)
