/* Xiao Bai — photo-led Audi A4L B8 study. Coordinates in metres.
   This is an editable visual mesh, not an OEM CAD surface or print-ready solid. */
(function(){
const T=THREE;
window.buildXiaobai=function(){
 const car=new T.Group(); car.name='XIAOBAI_A4L_B8_2012_v01';
 const mats={
 paint:new T.MeshPhysicalMaterial({color:0xf0f0e9,metalness:.24,roughness:.34,clearcoat:1,clearcoatRoughness:.25,side:T.DoubleSide}),
 glass:new T.MeshPhysicalMaterial({color:0x090e12,metalness:.15,roughness:.26,clearcoat:1,side:T.DoubleSide}),
 rubber:new T.MeshStandardMaterial({color:0x151719,roughness:.88,side:T.DoubleSide}),
 black:new T.MeshStandardMaterial({color:0x12171b,roughness:.42,side:T.DoubleSide}),
 chrome:new T.MeshStandardMaterial({color:0xc4cbd0,metalness:1,roughness:.19,side:T.DoubleSide}),
 silver:new T.MeshStandardMaterial({color:0xb9bdc0,metalness:.85,roughness:.28,side:T.DoubleSide}),
 seam:new T.MeshStandardMaterial({color:0x414543,roughness:.65}),
 lens:new T.MeshPhysicalMaterial({color:0x637580,metalness:.5,roughness:.14,clearcoat:1,side:T.DoubleSide}),
 led:new T.MeshStandardMaterial({color:0xe1edf7,emissive:0x879eab,emissiveIntensity:.25}),
 red:new T.MeshPhysicalMaterial({color:0x9e0714,metalness:.25,roughness:.2,clearcoat:1,side:T.DoubleSide}),
 redlight:new T.MeshStandardMaterial({color:0xe0242b,emissive:0x7a0004,emissiveIntensity:.45})
 };
 const V=a=>new T.Vector3(...a);
 function mesh(g,m,n,parent=car){let o=new T.Mesh(g,m);o.name=n;o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function grid(fn,nu,nv,m,n,parent=car){const p=[],uv=[],ind=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){p.push(...fn(i/nu,j/nv));uv.push(i/nu,j/nv);if(i<nu&&j<nv){let a=i*(nv+1)+j,b=a+nv+1;ind.push(a,b,a+1,b,b+1,a+1)}}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ind);g.computeVertexNormals();return mesh(g,m,n,parent)}
 function tube(pts,r,m,n,closed=false,parent=car,smooth=true){let arr=pts.map(V);const c=smooth?new T.CatmullRomCurve3(arr,closed,'centripetal'):new T.CurvePath();if(!smooth){for(let i=1;i<arr.length;i++)c.add(new T.LineCurve3(arr[i-1],arr[i]));if(closed)c.add(new T.LineCurve3(arr[arr.length-1],arr[0]));}return mesh(new T.TubeGeometry(c,Math.max(24,pts.length*5),r,6,closed),m,n,parent)}
 function poly(points,m,n,parent=car){const c=new T.Vector3();points.forEach(p=>c.add(V(p)));c.divideScalar(points.length);let normal=V(points[1]).sub(V(points[0])).cross(V(points[2]).sub(V(points[0])));let ax=Math.abs(normal.x)>Math.abs(normal.z)?0:2;let flat=points.map(p=>new T.Vector2(p[ax===0?2:0],p[1]));let faces=T.ShapeUtils.triangulateShape(flat,[]);let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));g.setIndex(faces.flat());g.computeVertexNormals();return mesh(g,m,n,parent)}
 function ball(pos,scale,m,n,parent=car){let o=mesh(new T.SphereGeometry(1,24,14),m,n,parent);o.position.set(...pos);o.scale.set(...scale);return o}
 function box(pos,size,m,n,parent=car){let o=mesh(new T.BoxGeometry(...size),m,n,parent);o.position.set(...pos);return o}
 function ring(pos,r,t,m,n,parent=car){let o=mesh(new T.TorusGeometry(r,t,8,64),m,n,parent);o.position.set(...pos);return o}
 function interp(kn,x){if(x<=kn[0][0])return kn[0][1];for(let i=1;i<kn.length;i++)if(x<=kn[i][0]){let a=kn[i-1],b=kn[i],h=b[0]-a[0],t=(x-a[0])/h,d=(b[1]-a[1])/h;let prev=i>1?(a[1]-kn[i-2][1])/(a[0]-kn[i-2][0]):d,next=i+1<kn.length?(kn[i+1][1]-b[1])/(kn[i+1][0]-b[0]):d;let m0=prev*d<=0?0:2*prev*d/(prev+d),m1=d*next<=0?0:2*d*next/(d+next);return (2*t*t*t-3*t*t+1)*a[1]+(t*t*t-2*t*t+t)*h*m0+(-2*t*t*t+3*t*t)*b[1]+(t*t*t-t*t)*h*m1;}return kn.at(-1)[1];}
 function mappedPoly(arr,fn,m,n){let shape=arr.map(p=>new T.Vector2(...p)),faces=T.ShapeUtils.triangulateShape(shape,[]),pos=[];for(const f of faces){let a=arr[f[0]],b=arr[f[1]],c=arr[f[2]],N=14;function p(i,j){let u=i/N,v=j/N;return fn(a[0]*(1-u-v)+b[0]*u+c[0]*v,a[1]*(1-u-v)+b[1]*u+c[1]*v)}for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){pos.push(...p(i,j),...p(i+1,j),...p(i,j+1));if(j<N-i-1)pos.push(...p(i+1,j),...p(i+1,j+1),...p(i,j+1));}}let g=new T.BufferGeometry();let unique=[],idx=[],lookup=new Map();for(let k=0;k<pos.length;k+=3){let key=pos.slice(k,k+3).map(v=>v.toFixed(7)).join(',');if(!lookup.has(key)){lookup.set(key,unique.length/3);unique.push(...pos.slice(k,k+3));}idx.push(lookup.get(key));}g.setAttribute('position',new T.Float32BufferAttribute(unique,3));g.setIndex(idx);g.computeVertexNormals();return mesh(g,m,n);}
 function deform(x,y,z){let f=Math.max(0,1-(x+L)/.48),r=Math.max(0,1-(L-x)/.48);return[x+f*(.165*Math.pow(Math.abs(z)/.86,3)+.065*Math.pow((y-.55)/.4,4))-r*(.15*Math.pow(Math.abs(z)/.86,3)+.058*Math.pow((y-.58)/.4,4)),y,z];}

 const L=2.3815,axles=[-1.46,1.409],cy=.32695;
 function wid(x){return interp([[-L,.84],[-2.24,.882],[-1.80,.902],[-1.46,.913],[-.9,.902],[0,.903],[1.409,.913],[1.94,.891],[2.25,.882],[L,.84]],x)}
 function deck(x){return interp([[-L,.89],[-2.18,.909],[-1.55,.924],[-.78,.962],[.7,.979],[1.7,.963],[2.18,.944],[L,.893]],x)}
 function bottom(x){let b=.205;for(const w of axles){const d=Math.abs(x-w);if(d<.387){let v=cy+Math.sqrt(Math.max(0,.387**2-d*d));b=Math.max(b,v)}}return b;}
 function sideZ(x,y){let top=deck(x)-.07;let t=T.MathUtils.clamp((y-.205)/(top-.205),0,1);return wid(x)*interp([[0,.933],[.12,.963],[.45,.993],[.78,1],[1,.98]],t)}
 // Lower body: smooth longitudinal loft with true open wheel arches.
 for(const s of [-1,1]){
 grid((u,v)=>{let x=-L+2*L*u,lo=bottom(x),hi=deck(x)-.07,y=lo+(hi-lo)*v;return deform(x,y,s*sideZ(x,y))},380,14,mats.paint,'body_side_'+s);
 grid((u,v)=>{let x=-L+2*L*u;return deform(x,deck(x)-.07+.07*Math.sin(v*Math.PI/2),s*wid(x)*.98*Math.cos(v*Math.PI/2))},260,30,mats.paint,'hood_deck_shoulder_'+s);
 // sculpted arch lips / dark inner wells
 for(const w of axles){let pts=[];for(let i=0;i<=64;i++){let a=Math.PI*i/64;let x=w+.387*Math.cos(a),y=cy+.387*Math.sin(a);pts.push([x,y,s*(sideZ(x,y)+.001)])}tube(pts,.005,mats.paint,'wheel_arch_lip',false,car,false);
 grid((u,v)=>{let a=u*Math.PI,x=w+.384*Math.cos(a),y=cy+.384*Math.sin(a);return[x,y,s*(sideZ(x,y)-.02-.18*v)]},64,2,mats.black,'wheel_well');}
 }
 function frontX(z,y=0){return -L-.003+.165*Math.pow(Math.abs(z)/.86,3)+.065*Math.pow((y-.55)/.4,4)}
 function rearX(z,y=0){return L+.002-.15*Math.pow(Math.abs(z)/.86,3)-.058*Math.pow((y-.58)/.4,4)}
 for(const f of [-1,1]){let fn=f<0?frontX:rearX;grid((u,v)=>{let z=(u*2-1)*.84,top=(f<0?.89:.893)-.07+.07*Math.sqrt(Math.max(0,1-(z/.84)**2)),y=.21+v*(top-.21);return[fn(z,y),y,z]},60,20,mats.paint,f<0?'front_bumper':'rear_bumper')}
 box([.08,.19,0],[3.87,.035,1.40],mats.black,'simplified_undertray');
 // Cabin envelope. Top is gently crowned; side windows sit on the same surface.
 const roofKn=[[-.82,.965],[-.70,1.035],[-.48,1.21],[-.18,1.381],[.07,1.411],[.48,1.417],[.84,1.39],[1.12,1.265],[1.42,1.064],[1.62,.97]];
 function roof(x){return interp(roofKn,x)}
 function roofW(x){return interp([[-.82,.79],[-.18,.67],[.5,.668],[.9,.68],[1.62,.80]],x)}
 const belt=.94;
 for(const s of [-1,1]){
 grid((u,v)=>{let x=-.82+2.44*u,h=roof(x),w=roofW(x);return[x,belt+(h-belt)*v,s*(.831*(1-v)+w*v+.010*Math.sin(v*Math.PI))]},150,10,mats.paint,'cabin_pillars_'+s);
 }
 grid((u,v)=>{let x=-.82+2.44*u,z=(2*v-1)*roofW(x);return[x,roof(x)+.009*(1-(2*v-1)**2),z]},170,36,mats.paint,'roof');
 function winZ(x,y,s){const t=(y-belt)/(roof(x)-belt);return s*(.831*(1-t)+roofW(x)*t+.010*Math.sin(t*Math.PI)+.006)}
 function sideWindow(arr,s,name){let pts=arr.map(([x,y])=>[x,y,winZ(x,y,s)]);mappedPoly(arr,(x,y)=>[x,y,winZ(x,y,s)+s*.002],mats.glass,name);tube(pts,.006,mats.chrome,name+'_chrome',true,car,false);return pts;}
 for(const s of [-1,1]){
 sideWindow([[-.714,.976],[-.527,1.123],[-.161,1.337],[.267,1.367],[.267,.98]],s,'front_window_'+s);
 sideWindow([[.332,.981],[.332,1.368],[.735,1.343],[.99,1.225],[1.158,1.043],[1.15,.983]],s,'rear_window_'+s);
 sideWindow([[1.20,.985],[1.203,1.105],[1.455,.994]],s,'quarter_window_'+s);
 mappedPoly([[.251,.973],[.251,1.373],[.348,1.372],[.348,.974]],(x,y)=>[x,y,winZ(x,y,s)+s*.007],mats.glass,'black_B_pillar');
 // door shutlines, four handles, shoulder crease, lower sill
 let paths=[[[ -.716,.943],[-.712,.72],[-.685,.40],[-.64,.31],[-.53,.28],[.308,.28]],[[.308,.941],[.308,.28]],[[.308,.28],[.90,.28],[1.06,.345],[1.13,.585],[1.18,.72],[1.42,.943]]];
 for(let d=0;d<paths.length;d++){let c=new T.CatmullRomCurve3(paths[d].map(([x,y])=>new T.Vector3(x,y,0)),false,'centripetal');tube(c.getPoints(100).map(p=>[p.x,p.y,s*(sideZ(p.x,p.y)+.004)]),.0011,mats.seam,'door_seam_'+s+'_'+d,false,car,false);}
 for(let x of [.105,.986]){ball([x,.803,s*.900],[.084,.017,.012],mats.seam,'handle_recess');ball([x-.005,.81,s*.916],[.076,.012,.013],mats.paint,'body_color_door_handle');}
 tube([[-1.98,.816,s*.884],[-1.46,.84,s*.915],[-.72,.86,s*.90],[.35,.879,s*.898],[1.41,.89,s*.904],[2.15,.855,s*.861]],.002,mats.paint,'shoulder_crease');
 tube([[-1.065,.236,s*.87],[-.7,.231,s*.883],[.2,.231,s*.883],[.99,.24,s*.887]],.01,mats.paint,'lower_sill');
 tube([[-1.06,.205,s*.86],[.9,.205,s*.86]],.003,mats.chrome,'sill_trim',false,car,false);
 // Mirror triangular base, body-colour shell and indicator ribbon.
 ball([-.62,.994,s*.865],[.078,.034,.045],mats.black,'mirror_mount');
 ball([-.64,1.025,s*.994],[.124,.057,.077],mats.paint,'white_mirror_shell');
 ball([-.597,1.025,s*1.017],[.009,.043,.062],mats.chrome,'mirror_glass');
 tube([[-.744,1.009,s*.966],[-.73,1.01,s*1.043],[-.67,1.012,s*1.068]],.005,mats.led,'mirror_indicator');
 }
 // Windscreen and rear glass mapped onto their actual loft.
 function glassPatch(x0,x1,widthRatio,name){grid((u,v)=>{let x=x0+(x1-x0)*u,q=(v*2-1)*widthRatio;return[x,roof(x)+.014*(1-q*q)+.005,q*roofW(x)]},50,34,mats.glass,name)}
 glassPatch(-.77,-.205,.935,'opaque_front_windscreen');glassPatch(.941,1.535,.923,'opaque_rear_windscreen');
 for(const s of [-1,1])tube([[-.754,roof(-.754)+.012,s*roofW(-.754)*.935],[-.51,roof(-.51)+.012,s*roofW(-.51)*.935],[-.205,roof(-.205)+.012,s*roofW(-.205)*.935]],.004,mats.black,'windscreen_seal');
 // Closed sunroof follows roof curvature.
 grid((u,v)=>{let x=-.045+.62*u,q=(v*2-1)*.59;return[x,roof(x)+.014*(1-q*q)+.007,q*roofW(x)]},24,20,mats.glass,'closed_sunroof');
 for(const s of [-1,1])tube([[-.753,1.019,s*.10],[-.69,1.075,s*.43]],.004,mats.black,'windscreen_wiper',false,car,false);
 for(let j=0;j<8;j++){let x=1.02+j*.055;let q=.85; tube([[x,roof(x)+.02,-roofW(x)*q],[x,roof(x)+.025,0],[x,roof(x)+.02,roofW(x)*q]],.0007,mats.seam,'rear_demister');}
 // Hood perimeter and two characteristic crease lines.
 for(const s of [-1,1]){
 let seamPts=[];for(let j=0;j<=40;j++){let x=-2.31+1.51*j/40,z=s*(.70+.035*j/40),q=Math.abs(z)/(wid(x)*.98);seamPts.push(deform(x,deck(x)-.07+.07*Math.sqrt(1-q*q)+.002,z));}tube(seamPts,.0012,mats.seam,'hood_shutline',false,car,false);
 let creasePts=[];for(let j=0;j<=40;j++){let x=-2.25+1.43*j/40,z=s*(.38+.22*j/40),q=Math.abs(z)/(wid(x)*.98);creasePts.push(deform(x,deck(x)-.07+.07*Math.sqrt(1-q*q)+.0015,z));}tube(creasePts,.0015,mats.paint,'hood_powerline',false,car,false);
 }
 // Face helper takes 2D [lateral, height] points.
 function face(arr,front,m,n,offset=.009){let fn=front?frontX:rearX;return mappedPoly(arr,(z,y)=>[fn(z,y)+(front?-offset:offset),y,z],m,n)}
 function faceLine(arr,front,m,n,r=.004,close=false,offset=.014){let fn=front?frontX:rearX;return tube(arr.map(([z,y])=>[fn(z,y)+(front?-offset:offset),y,z]),r,m,n,close,car,false)}
 const grille=[[-.455,.82],[.455,.82],[.472,.767],[.409,.312],[.35,.279],[-.35,.279],[-.409,.312],[-.472,.767]];
 face(grille,true,mats.black,'singleframe_grille');faceLine(grille,true,mats.chrome,'singleframe_chrome_surround',.013,true,.02);
 for(let y=.335;y<.805;y+=.06){let hw=.40+(y-.335)*.105;faceLine([[-hw,y],[hw,y]],true,mats.silver,'grille_horizontal_slat',.008,false,.025)}
 for(let z=-.34;z<.4;z+=.113)faceLine([[z,.30],[z,.801]],true,mats.black,'grille_vertical_slat',.009,false,.022);
 function rings(front,y,width,posx=null,parent=car){let r=width/5.8;for(let i=0;i<4;i++){let z=(i-1.5)*r*1.28;let o=ring([posx??(front?frontX(z,y)-.043:rearX(z,y)+.025),y,z],r,.0058,mats.chrome,'Audi_four_rings',parent);o.rotation.y=Math.PI/2;}}
 rings(true,.723,.27);rings(false,.857,.25);
 // Front projector housings and the pre-facelift dotted DRL signature.
 for(const s of [-1,1]){
 const shape=[[.502,.823],[.841,.86],[.848,.74],[.788,.696],[.499,.682]].map(([z,y])=>[z*s,y]);
 face(shape,true,mats.black,'headlight_black_housing_'+s,.015);faceLine(shape,true,mats.chrome,'headlight_edge',.004,true,.02);
 const z=.722*s,y=.783,x=frontX(z,y)-.032;
 let bezel=ring([x,y,z],.051,.008,mats.chrome,'projector_bezel');bezel.rotation.y=Math.PI/2;
 let lens=ball([x-.006,y,z],[.014,.043,.043],mats.lens,'projector_lens');
 let inner=ring([frontX(.57*s,.752)-.025,.752,.57*s],.030,.007,mats.chrome,'high_beam_reflector');inner.rotation.y=Math.PI/2;
 for(let k=0;k<13;k++){let z0=(.516+k*.024)*s,yy=.709+(k>8?(k-8)*.013:0);ball([frontX(z0,yy)-.027,yy,z0],[.003,.004,.005],mats.led,'DRL_LED');}
 // washer cover below lamp
 const washer=[[.625,.652],[.71,.658],[.715,.608],[.634,.603]].map(([z,y])=>[z*s,y]);faceLine(washer,true,mats.seam,'headlamp_washer_cover',.0018,true,.010);
 const intake=[[.50,.50],[.829,.50],[.851,.319],[.477,.315]].map(([z,y])=>[z*s,y]);face(intake,true,mats.black,'fog_intake',.012);
 for(let yy=.35;yy<.5;yy+=.045)faceLine([[.51*s,yy],[.81*s,yy]],true,mats.seam,'fog_grille_slat',.006,false,.019);
 const fz=.724*s,fy=.405;let fog=ring([frontX(fz,fy)-.035,fy,fz],.060,.008,mats.chrome,'round_foglamp_trim');fog.rotation.y=Math.PI/2;ball([frontX(fz,fy)-.037,fy,fz],[.013,.047,.047],mats.lens,'foglamp_lens');
 }
 face([[-.43,.255],[.43,.255],[.405,.212],[-.405,.212]],true,mats.black,'lower_center_intake');
 for(let z=-.34;z<.4;z+=.11)faceLine([[z,.214],[z,.253]],true,mats.paint,'lower_intake_divider',.009,false,.019);
 // Rear light clusters: two-part lamps, horizontal light guides, visible dot modules.
 for(const s of [-1,1]){
 const outer=[[.56,.865],[.837,.833],[.855,.741],[.812,.69],[.584,.713]].map(([z,y])=>[z*s,y]);
 const inner=[[.55,.864],[.314,.839],[.323,.775],[.555,.717]].map(([z,y])=>[z*s,y]);
 for(const [i,a]of [outer,inner].entries()){face(a,false,mats.red,'tail_lamp_'+s+'_'+i,.017);faceLine(a,false,mats.seam,'tail_lamp_gasket',.003,true,.019);}
 for(let row=0;row<3;row++)for(let col=0;col<12;col++){let z=(.58+col*.019)*s,y=.742+row*.026;ball([rearX(z,y)+.023,y,z],[.003,.007,.006],mats.redlight,'tail_LED_cell');}
 faceLine([[.59*s,.724],[.797*s,.708],[.832*s,.743]],false,mats.redlight,'tail_light_guide',.007,false,.027);
 faceLine([[.343*s,.792],[.541*s,.741]],false,mats.redlight,'inner_tail_light_guide',.008,false,.026);
 // continuation around rear quarter
 mappedPoly([[2.20,.827],[2.04,.838],[2.04,.721],[2.20,.714]],(x,y)=>[x,y,s*(sideZ(x,y)+.010)],mats.red,'tail_lamp_side');
 tube([[2.07,.744,s*(sideZ(2.07,.744)+.015)],[2.20,.733,s*(sideZ(2.20,.733)+.015)]],.005,mats.redlight,'tail_side_strip',false,car,false);
 }
 const trunk=[[-.59,.868],[-.55,.686],[-.45,.53],[-.34,.504],[.34,.504],[.45,.53],[.55,.686],[.59,.868]];
 faceLine(trunk,false,mats.seam,'trunk_shutline',.0021,false,.013);
 tube([[1.66,.963,-.73],[2.16,.925,-.71],[2.3,.899,-.59]],.002,mats.seam,'trunk_top_left');tube([[1.66,.963,.73],[2.16,.925,.71],[2.3,.899,.59]],.002,mats.seam,'trunk_top_right');
 face([[-.73,.31],[.73,.31],[.71,.214],[-.71,.214]],false,mats.black,'rear_lower_valance',.014);
 for(const z of [.68,.59]){let o=ring([2.351,.241,z],.037,.006,mats.chrome,'left_twin_exhaust');o.rotation.y=Math.PI/2;let cap=mesh(new T.CircleGeometry(.032,32),mats.black,'exhaust_dark_inside');cap.rotation.y=Math.PI/2;cap.position.set(2.346,.241,z);}
 for(let z of [-.74,-.32,.32,.74]){let o=ring([rearX(z,.427)+.008,.427,z],.012,.0013,mats.seam,'rear_parking_sensor');o.rotation.y=Math.PI/2;}
 // Fuel flap on passenger side, photos show it on right rear quarter.
 tube([[1.49,.80,-.908],[1.72,.80,-.900],[1.73,.685,-.893],[1.49,.685,-.907]],.002,mats.seam,'fuel_filler_door',true,car,false);
 // Seven-spoke, 16-inch appearance wheels. Tyre size provisional pending sidewall photo.
 const wheelGroups=[];
 for(const [wi,x]of axles.entries())for(const s of [-1,1]){
 let wg=new T.Group();wg.name=(wi?'rear':'front')+'_wheel_'+s;wg.position.set(x,cy,s*(wi?.775:.782));if(s<0)wg.rotation.y=Math.PI;car.add(wg);wheelGroups.push(wg);
 let profile=[[.204,-.082],[.216,-.103],[.253,-.111],[.295,-.100],[.320,-.072],[.32695,-.038],[.32695,.038],[.320,.072],[.295,.100],[.253,.112],[.216,.102],[.204,.08]].map(([r,z])=>new T.Vector2(r,z));
 let tire=mesh(new T.LatheGeometry(profile,96),mats.rubber,'225_55_R16_tyre',wg);tire.rotation.x=Math.PI/2;
 for(const zz of [-.04,0,.04])ring([0,0,zz],.3268,.0013,mats.black,'tread_circumferential_groove',wg);
 for(let k=0;k<72;k++){let a=k*Math.PI*2/72;for(const zz of [-.075,.075]){let p1=[Math.cos(a)*.321,Math.sin(a)*.321,zz],p2=[Math.cos(a+.025)*.327,Math.sin(a+.025)*.327,zz*.48];tube([p1,p2],.0008,mats.black,'tread_sipe',false,wg,false)}}
 let barrel=mesh(new T.CylinderGeometry(.204,.204,.13,72,1,true),mats.silver,'rim_barrel',wg);barrel.rotation.x=Math.PI/2;
 ring([0,0,.102],.203,.009,mats.silver,'rim_outer_lip',wg);ring([0,0,.104],.187,.004,mats.chrome,'rim_inner_lip',wg);
 let disc=mesh(new T.CylinderGeometry(.148,.148,.014,64),new T.MeshStandardMaterial({color:0x686b6c,metalness:.8,roughness:.55}),'brake_disc',wg);disc.rotation.x=Math.PI/2;disc.position.z=.035;
 box([.12,.015,.052],[.05,.12,.037],mats.seam,'brake_caliper',wg);
 for(let k=0;k<7;k++){
 let sh=new T.Shape();sh.moveTo(-.033,.050);sh.quadraticCurveTo(-.027,.095,-.030,.132);sh.lineTo(-.041,.192);sh.quadraticCurveTo(0,.207,.041,.192);sh.lineTo(.025,.115);sh.quadraticCurveTo(.021,.081,.031,.052);sh.closePath();
 let g=new T.ExtrudeGeometry(sh,{depth:.018,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.005,bevelThickness:.004,curveSegments:8});let o=mesh(g,mats.silver,'seven_spoke_'+k,wg);o.rotation.z=k*Math.PI*2/7+.12;o.position.z=.071;
 let a=k*Math.PI*2/7+.12;let pts=[[0,.09,.097],[0,.177,.099]].map(([xx,yy,zz])=>[-yy*Math.sin(a),yy*Math.cos(a),zz]);tube(pts,.0016,mats.chrome,'spoke_center_ridge',false,wg,false);
 }
 let hub=mesh(new T.CylinderGeometry(.064,.072,.022,64),mats.silver,'hub',wg);hub.rotation.x=Math.PI/2;hub.position.z=.077;
 for(let k=0;k<5;k++){let a=k*Math.PI*2/5;let xx=.053*Math.sin(a),yy=.053*Math.cos(a);ball([xx,yy,.092],[.011,.011,.003],mats.black,'lug_recess',wg);ball([xx,yy,.094],[.006,.006,.003],mats.chrome,'lug_bolt',wg)}
 let cap=mesh(new T.CylinderGeometry(.033,.033,.006,48),mats.silver,'Audi_center_cap',wg);cap.rotation.x=Math.PI/2;cap.position.z=.103;
 for(let j=0;j<4;j++){let o=ring([(j-1.5)*.0105,0,.108],.008,.0013,mats.chrome,'hub_four_rings',wg);}
 ball([.17*Math.cos(.6),.17*Math.sin(.6),.115],[.005,.008,.006],mats.black,'tyre_valve',wg);
 }
 // Canvas typography is rendered at high resolution, with no invented dealer microprint.
 function textTexture(text,opts={}){let c=document.createElement('canvas');c.width=opts.w||1024;c.height=opts.h||256;let ctx=c.getContext('2d');if(opts.bg){ctx.fillStyle=opts.bg;ctx.fillRect(0,0,c.width,c.height)}ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=(opts.font||'600 165px Arial, "PingFang SC", sans-serif');if(opts.metal){let gr=ctx.createLinearGradient(0,40,0,230);gr.addColorStop(0,'#eef1f1');gr.addColorStop(.4,'#a0a8ae');gr.addColorStop(.6,'#f7fafb');gr.addColorStop(1,'#5d656c');ctx.fillStyle=gr;ctx.shadowColor='#35393a';ctx.shadowBlur=3;ctx.shadowOffsetY=3;}else ctx.fillStyle=opts.color||'#fff';ctx.save();ctx.translate(c.width/2,c.height*.52);ctx.scale(c.width*.88/ctx.measureText(text).width,1);ctx.fillText(text,0,0);ctx.restore();if(opts.border){ctx.strokeStyle='#e9effb';ctx.lineWidth=6;ctx.strokeRect(14,14,c.width-28,c.height-28);}let tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;return tx;}
 function label(text,front,z,y,w,h,opts={}){let tx=textTexture(text,opts);let m=new T.MeshStandardMaterial({map:tx,transparent:!opts.bg,metalness:opts.metal?.65:.12,roughness:.35,side:T.DoubleSide,depthWrite:!!opts.bg});let o=mesh(new T.PlaneGeometry(w,h),m,'label_'+text);o.rotation.y=front?-Math.PI/2:Math.PI/2;o.position.set((front?frontX(z,y)-.056:rearX(z,y)+.034),y,z);return o;}
 for(const front of [true,false]){
 const x=front?frontX(0,.55)-.033:rearX(0,.649)+.017,y=front?.545:.649;
 box([x,y,0],[.018,.157,.464],mats.black,'plate_holder_'+front);
 label('浙B·8C37M',front,0,y,.440,.140,{bg:'#084ba5',border:true,font:'500 172px "Arial Narrow", "PingFang SC", sans-serif'});
 }
 function badge(text,z,y,w,h){let data=window.XIAOBAI_GLYPHS?.[text];if(!data){return label(text,false,z,y,w,h,{metal:true})}let path=new T.ShapePath(),b=data.bounds;function xx(v){return (v-(b.x1+b.x2)/2)/(b.x2-b.x1)*w}function yy(v){return -(v-(b.y1+b.y2)/2)/(b.y2-b.y1)*h}for(let c of data.commands){if(c.type==='M')path.moveTo(xx(c.x),yy(c.y));else if(c.type==='L')path.lineTo(xx(c.x),yy(c.y));else if(c.type==='Q')path.quadraticCurveTo(xx(c.x1),yy(c.y1),xx(c.x),yy(c.y));else if(c.type==='C')path.bezierCurveTo(xx(c.x1),yy(c.y1),xx(c.x2),yy(c.y2),xx(c.x),yy(c.y));else if(c.type==='Z')path.currentPath.closePath();}let shapes=path.toShapes();let g=new T.ExtrudeGeometry(shapes,{depth:.0025,bevelEnabled:true,bevelSize:.0005,bevelThickness:.0006,bevelSegments:2,curveSegments:8});let o=mesh(g,mats.chrome,'embossed_badge_'+text);o.rotation.y=Math.PI/2;o.position.set(rearX(z,y)+.023,y,z);}
 badge('A4L',.57,.589,.153,.037);
 badge('一汽奥迪',-.55,.615,.162,.027);
 badge('2.0T',-.565,.567,.124,.030);
 car.userData={version:'0.1',units:'metres',description:'Photo-led visual study; not print-ready or OEM CAD',dimensions:{length:4.763,width:1.826,height:1.426,wheelbase:2.869},dimensionEvidence:'Historical published specifications; old Audi brochure URL returns 404',tyre:'225/55 R16 provisional; actual sidewall unreadable',plate:'浙B·8C37M',rearBadges:['A4L','一汽奥迪','2.0T'],unknown:['Exact wheel surface profile','Unseen underbody','Dealer plate frame microprint','OEM surface radii']};
 car.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.normal;if(!a)return;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),l=Math.hypot(x,y,z);if(l>1e-10)a.setXYZ(i,x/l,y/l,z/l);else a.setXYZ(i,0,1,0);}a.needsUpdate=true;});
 return {car,mats,wheelGroups};
};
})();
