from pathlib import Path
p=Path('outputs/xiaobai-3d/model.js');s=p.read_text()
s=s.replace("[.48,1.426]","[.48,1.417]").replace("[.07,1.42]","[.07,1.411]")
s=s.replace("ctx.fillText(text,c.width/2,c.height*.52,c.width*.94);", "ctx.save();ctx.translate(c.width/2,c.height*.52);ctx.scale(c.width*.88/ctx.measureText(text).width,1);ctx.fillText(text,0,0);ctx.restore();")
pos=s.index(" label('A4L'")
s=s[:pos]+''' function badge(text,z,y,w,h){let data=window.XIAOBAI_GLYPHS?.[text];if(!data){return label(text,false,z,y,w,h,{metal:true})}let path=new T.ShapePath(),b=data.bounds;function xx(v){return (v-(b.x1+b.x2)/2)/(b.x2-b.x1)*w}function yy(v){return -(v-(b.y1+b.y2)/2)/(b.y2-b.y1)*h}for(let c of data.commands){if(c.type==='M')path.moveTo(xx(c.x),yy(c.y));else if(c.type==='L')path.lineTo(xx(c.x),yy(c.y));else if(c.type==='Q')path.quadraticCurveTo(xx(c.x1),yy(c.y1),xx(c.x),yy(c.y));else if(c.type==='C')path.bezierCurveTo(xx(c.x1),yy(c.y1),xx(c.x2),yy(c.y2),xx(c.x),yy(c.y));else if(c.type==='Z')path.currentPath.closePath();}let shapes=path.toShapes();let g=new T.ExtrudeGeometry(shapes,{depth:.0025,bevelEnabled:true,bevelSize:.0005,bevelThickness:.0006,bevelSegments:2,curveSegments:8});let o=mesh(g,mats.chrome,'embossed_badge_'+text);o.rotation.y=Math.PI/2;o.position.set(rearX(z,y)+.023,y,z);}
 badge('A4L',.57,.589,.153,.037);
 badge('一汽奥迪',-.55,.615,.162,.027);
 badge('2.0T',-.565,.567,.124,.030);
''' + s[s.index(' car.userData=',pos):]
s=s.replace(" // door shutlines, four handles, shoulder crease, lower sill", " mappedPoly([[.251,.973],[.251,1.373],[.348,1.372],[.348,.974]],(x,y)=>[x,y,winZ(x,y,s)+s*.007],mats.glass,'black_B_pillar');\n // door shutlines, four handles, shoulder crease, lower sill")
p.write_text(s)
p=Path('outputs/xiaobai-3d/index.html');s=p.read_text().replace('<script src="model.js">','<script src="glyphs.js"></script><script src="model.js">').replace('标牌文字采用贴图','车牌采用贴图，尾标采用凸字几何');p.write_text(s)
