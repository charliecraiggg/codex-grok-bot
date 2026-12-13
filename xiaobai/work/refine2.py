from pathlib import Path
p=Path('outputs/xiaobai-3d/model.js');s=p.read_text()
s=s.replace("g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();return mesh(g,m,n);", "let unique=[],idx=[],lookup=new Map();for(let k=0;k<pos.length;k+=3){let key=pos.slice(k,k+3).map(v=>v.toFixed(7)).join(',');if(!lookup.has(key)){lookup.set(key,unique.length/3);unique.push(...pos.slice(k,k+3));}idx.push(lookup.get(key));}g.setAttribute('position',new T.Float32BufferAttribute(unique,3));g.setIndex(idx);g.computeVertexNormals();return mesh(g,m,n);")
s=s.replace(".015*Math.pow((y-.55)/.4,2)",".065*Math.pow((y-.55)/.4,4)").replace(".016*Math.pow((y-.58)/.4,2)",".058*Math.pow((y-.58)/.4,4)")
s=s.replace("[[0,.945],[.12,.969],[.45,.991],[.78,1],[1,.98]]","[[0,.933],[.12,.963],[.45,.993],[.78,1],[1,.98]]")
a=s.index(' let paths=');b=s.index('\n for(let d=',a)
s=s[:a]+" let paths=[[[ -.716,.943],[-.712,.72],[-.685,.40],[-.64,.31],[-.53,.28],[.308,.28]],[[.308,.941],[.308,.28]],[[.308,.28],[.90,.28],[1.06,.345],[1.13,.585],[1.18,.72],[1.42,.943]]];"+s[b:]
s=s.replace("poly([[2.26,.827,s*.85],[2.04,.838,s*.886],[2.04,.721,s*.886],[2.27,.714,s*.85]],mats.red,'tail_lamp_side');", "mappedPoly([[2.20,.827],[2.04,.838],[2.04,.721],[2.20,.714]],(x,y)=>[x,y,s*(sideZ(x,y)+.010)],mats.red,'tail_lamp_side');")
s=s.replace("tube([[2.07,.744,s*.89],[2.22,.733,s*.874]],.005,mats.redlight,'tail_side_strip',false,car,false);", "tube([[2.07,.744,s*(sideZ(2.07,.744)+.015)],[2.20,.733,s*(sideZ(2.20,.733)+.015)]],.005,mats.redlight,'tail_side_strip',false,car,false);")
# Map all decorative seam positions to skin instead of their old hand-estimated Z.
s=s.replace(".0014,mats.seam", ".0011,mats.seam")
s=s.replace("tube([[-2.27,.862,s*.71],[-1.9,.903,s*.72],[-1.45,.935,s*.70],[-.81,.96,s*.75]],.002,mats.seam,'hood_shutline');", "let seamPts=[];for(let j=0;j<=40;j++){let x=-2.31+1.51*j/40,z=s*(.70+.035*j/40),q=Math.abs(z)/(wid(x)*.98);seamPts.push(deform(x,deck(x)-.07+.07*Math.sqrt(1-q*q)+.002,z));}tube(seamPts,.0012,mats.seam,'hood_shutline',false,car,false);")
s=s.replace("tube([[-2.2,.875,s*.38],[-1.85,.911,s*.43],[-1.38,.942,s*.50],[-.83,.962,s*.60]],.0022,mats.paint,'hood_powerline');", "let creasePts=[];for(let j=0;j<=40;j++){let x=-2.25+1.43*j/40,z=s*(.38+.22*j/40),q=Math.abs(z)/(wid(x)*.98);creasePts.push(deform(x,deck(x)-.07+.07*Math.sqrt(1-q*q)+.0015,z));}tube(creasePts,.0015,mats.paint,'hood_powerline',false,car,false);")
p.write_text(s)
