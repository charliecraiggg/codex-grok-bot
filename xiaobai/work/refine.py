from pathlib import Path
p=Path('outputs/xiaobai-3d/model.js');s=p.read_text()
a=s.index(' function interp(');b=s.index('\n const L=',a)
s=s[:a]+''' function interp(kn,x){if(x<=kn[0][0])return kn[0][1];for(let i=1;i<kn.length;i++)if(x<=kn[i][0]){let a=kn[i-1],b=kn[i],h=b[0]-a[0],t=(x-a[0])/h,d=(b[1]-a[1])/h;let prev=i>1?(a[1]-kn[i-2][1])/(a[0]-kn[i-2][0]):d,next=i+1<kn.length?(kn[i+1][1]-b[1])/(kn[i+1][0]-b[0]):d;let m0=prev*d<=0?0:2*prev*d/(prev+d),m1=d*next<=0?0:2*d*next/(d+next);return (2*t*t*t-3*t*t+1)*a[1]+(t*t*t-2*t*t+t)*h*m0+(-2*t*t*t+3*t*t)*b[1]+(t*t*t-t*t)*h*m1;}return kn.at(-1)[1];}
 function mappedPoly(arr,fn,m,n){let shape=arr.map(p=>new T.Vector2(...p)),faces=T.ShapeUtils.triangulateShape(shape,[]),pos=[];for(const f of faces){let a=arr[f[0]],b=arr[f[1]],c=arr[f[2]],N=14;function p(i,j){let u=i/N,v=j/N;return fn(a[0]*(1-u-v)+b[0]*u+c[0]*v,a[1]*(1-u-v)+b[1]*u+c[1]*v)}for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){pos.push(...p(i,j),...p(i+1,j),...p(i,j+1));if(j<N-i-1)pos.push(...p(i+1,j),...p(i+1,j+1),...p(i,j+1));}}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();return mesh(g,m,n);}
 function deform(x,y,z){let f=Math.max(0,1-(x+L)/.48),r=Math.max(0,1-(L-x)/.48);return[x+f*(.165*Math.pow(Math.abs(z)/.86,3)+.015*Math.pow((y-.55)/.4,2))-r*(.15*Math.pow(Math.abs(z)/.86,3)+.016*Math.pow((y-.58)/.4,2)),y,z];}
''' +s[b:]
s=s.replace('[[-L,.70],[-2.24,.84]','[[-L,.84],[-2.24,.882]').replace('[2.25,.846],[L,.70]','[2.25,.882],[L,.84]')
s=s.replace('[[-L,.83],[-2.18,.875]','[[-L,.89],[-2.18,.909]').replace('[2.18,.924],[L,.853]','[2.18,.944],[L,.893]')
s=s.replace('return [x,y,s*sideZ(x,y)]','return deform(x,y,s*sideZ(x,y))')
s=s.replace('return [x,deck(x)-.07+.07*Math.sin(v*Math.PI/2),s*wid(x)*(.98-.98*(1-Math.cos(v*Math.PI/2)))]','return deform(x,deck(x)-.07+.07*Math.sin(v*Math.PI/2),s*wid(x)*.98*Math.cos(v*Math.PI/2))')
s=s.replace("let z=(u*2-1)*.84,y=.21+v*(.845-.21);return[fn(z,y),y,z]","let z=(u*2-1)*.84,top=(f<0?.89:.893)-.07+.07*Math.sqrt(Math.max(0,1-(z/.84)**2)),y=.21+v*(top-.21);return[fn(z,y),y,z]")
s=s.replace("poly(pts,mats.glass,name);tube(pts,.007,mats.chrome,name+'_chrome',true,car,false)","mappedPoly(arr,(x,y)=>[x,y,winZ(x,y,s)+s*.002],mats.glass,name);tube(pts,.006,mats.chrome,name+'_chrome',true,car,false)")
s=s.replace("return poly(arr.map(([z,y])=>[fn(z,y)+(front?-offset:offset),y,z]),m,n)","return mappedPoly(arr,(z,y)=>[fn(z,y)+(front?-offset:offset),y,z],m,n)")
s=s.replace("for(let d=0;d<paths.length;d++)tube(paths[d].map(([x,y])=>[x,y,s*(sideZ(x,y)+.002)]),.0024,mats.seam,'door_seam_'+s+'_'+d);","for(let d=0;d<paths.length;d++){let c=new T.CatmullRomCurve3(paths[d].map(([x,y])=>new T.Vector3(x,y,0)),false,'centripetal');tube(c.getPoints(100).map(p=>[p.x,p.y,s*(sideZ(p.x,p.y)+.004)]),.0014,mats.seam,'door_seam_'+s+'_'+d,false,car,false);}")
s=s.replace("for(const z of [-.68,-.59])","for(const z of [.68,.59])")
s=s.replace("label('A4L',false,-.57","label('A4L',false,.57").replace("label('一汽奥迪',false,.55","label('一汽奥迪',false,-.55").replace("label('2.0T',false,.565","label('2.0T',false,-.565")
s=s.replace("roughness:.25,clearcoat:1,clearcoatRoughness:.17","roughness:.34,clearcoat:1,clearcoatRoughness:.25")
s=s.replace("metalness:.35,roughness:.16,clearcoat:1","metalness:.15,roughness:.26,clearcoat:1")
s=s.replace(".014*(1-(2*v-1)**2)",".009*(1-(2*v-1)**2)")
p.write_text(s)
p=Path('outputs/xiaobai-3d/viewer.js');s=p.read_text().replace('toneMappingExposure=1.12','toneMappingExposure=.92').replace('0x8a8c82,2.0','0x8a8c82,1.25').replace('light(-3,6,4,2.6','light(-3,6,4,2.0').replace('light(4,3,-4,1.7','light(4,3,-4,1.2');p.write_text(s)
