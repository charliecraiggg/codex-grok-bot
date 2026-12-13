from pathlib import Path
import shutil
p=Path('outputs/xiaobai-3d')
if not Path('work/v01-backup').exists():shutil.copytree(p,'work/v01-backup')
s=(p/'model.js').read_text()
s=s.replace("v01'","v02'").replace("version:'0.1'","version:'0.2'")
a=s.index(' function deform(');b=s.index(' box([.08,.19',a)
s=s[:a]+''' // Shared surface functions keep hood, shoulder and bumper boundaries coincident.
 const L=2.3815,axles=[-1.46,1.409],cy=.32695;
 function wid(x){return interp([[-L,.902],[-2.12,.906],[-1.46,.913],[-.82,.891],[0,.884],[.8,.895],[1.409,.913],[1.95,.909],[L,.891]],x)}
 function deck(x){return interp([[-L,.866],[-2.19,.919],[-1.64,.959],[-1.03,.988],[-.73,.995],[.4,.995],[1.53,.979],[1.92,.972],[2.20,.964],[L,.929]],x)}
 const SHOULDER=.125;
 function bottom(x){let b=.195;for(const w of axles){const d=Math.abs(x-w);if(d<.373)b=Math.max(b,cy+Math.sqrt(Math.max(0,.373**2-d*d)));}return b;}
 function sideZ(x,y){let top=deck(x)-SHOULDER,t=T.MathUtils.clamp((y-.195)/(top-.195),0,1);
 let section=interp([[0,.87],[.08,.927],[.21,.955],[.39,.960],[.6,.980],[.78,1],[.9,.999],[1,.973]],t);
 let wheelBulge=Math.max(...axles.map(a=>Math.exp(-Math.pow((x-a)/.48,4))));
 return wid(x)*(section+.011*wheelBulge*Math.sin(t*Math.PI));}
 function endDelta(z,y,front){let q=Math.abs(z)/.89;
 let sweep=(front?.42:.34)*Math.pow(q,3.7);
 let low=(front?.095:.135)*Math.pow(Math.max(0,(.48-y)/.285),2);
 let high=(front?.020:.038)*Math.pow(Math.max(0,(y-.72)/.25),2);
 return sweep+low+high;}
 function deform(x,y,z){let f=Math.pow(Math.max(0,1-(x+L)/.70),2),r=Math.pow(Math.max(0,1-(L-x)/.66),2);return[x+f*endDelta(z,y,true)-r*endDelta(z,y,false),y,z];}
 function frontX(z,y=.55){return -L+endDelta(z,y,true)}
 function rearX(z,y=.58){return L-endDelta(z,y,false)}
 function topY(x,z){let q=T.MathUtils.clamp(Math.abs(z)/(wid(x)*.973),0,1);return deck(x)-SHOULDER+SHOULDER*Math.sqrt(Math.max(0,1-q*q));}
 for(const s of [-1,1]){
 grid((u,v)=>{let x=-L+2*L*u,y=bottom(x)+(deck(x)-SHOULDER-bottom(x))*v;return deform(x,y,s*sideZ(x,y))},420,32,mats.paint,'sculpted_body_side_'+s);
 grid((u,v)=>{let x=-L+2*L*u,ang=v*Math.PI/2;return deform(x,deck(x)-SHOULDER+SHOULDER*Math.sin(ang),s*wid(x)*.973*Math.cos(ang))},300,48,mats.paint,'continuous_hood_shoulder_'+s);
 for(const w of axles){let pts=[];for(let i=0;i<=80;i++){let a=Math.PI*i/80,x=w+.373*Math.cos(a),y=cy+.373*Math.sin(a);pts.push(deform(x,y,s*(sideZ(x,y)+.001)))}tube(pts,.0035,mats.paint,'rolled_wheel_arch',false,car,false);
 grid((u,v)=>{let a=u*Math.PI,x=w+.371*Math.cos(a),y=cy+.371*Math.sin(a);return[x,y,s*(sideZ(x,y)-.01-.17*v)]},80,3,mats.black,'wheel_well');}
 }
 // Caps share the rounded section boundary; curved corners sweep rearward into each fender.
 for(const f of [-1,1]){let x=f*L,fn=f<0?frontX:rearX;grid((u,v)=>{
 let q=u*2-1,y=.195+v*(deck(x)-.195),span=y<=deck(x)-SHOULDER?sideZ(x,y):wid(x)*.973*Math.sqrt(Math.max(0,1-Math.pow((y-deck(x)+SHOULDER)/SHOULDER,2))),z=q*span;
 return[fn(z,y),y,z]},120,64,mats.paint,f<0?'rounded_front_bumper':'rounded_rear_bumper');}
''' +s[b:]
# New, lower shoulder cabin, rounded roof edge and longitudinal curvature.
s=s.replace("[[-.82,.965],[-.70,1.035],[-.48,1.21],[-.18,1.381],[.07,1.411],[.48,1.417],[.84,1.39],[1.12,1.265],[1.42,1.064],[1.62,.97]]","[[-.82,.99],[-.69,1.063],[-.46,1.243],[-.17,1.376],[.08,1.416],[.48,1.417],[.78,1.389],[1.06,1.294],[1.36,1.105],[1.63,.979]]")
s=s.replace("[[-.82,.79],[-.18,.67],[.5,.668],[.9,.68],[1.62,.80]]","[[-.82,.790],[-.18,.675],[.5,.666],[.9,.69],[1.62,.80]]")
s=s.replace("const belt=.94;","const belt=.954;")
s=s.replace(".831*(1-v)+w*v+.010*Math.sin(v*Math.PI)",".828*(1-v)+w*v+.019*Math.sin(v*Math.PI)")
s=s.replace(".831*(1-t)+roofW(x)*t+.010*Math.sin(t*Math.PI)",".828*(1-t)+roofW(x)*t+.019*Math.sin(t*Math.PI)")
s=s.replace("roof(x)+.009*(1-(2*v-1)**2)","roof(x)+.009*(1-(2*v-1)**2)-.012*Math.pow(Math.abs(2*v-1),10)")
# Smooth window outlines rather than 5-sided straight cuts.
a=s.index(' function sideWindow(');b=s.index(' for(const s of [-1,1]){',a)
s=s[:a]+''' function sideWindow(arr,s,name){
 let curve=new T.CatmullRomCurve3(arr.map(([x,y])=>new T.Vector3(x,y,0)),true,'centripetal');
 let outline=curve.getPoints(80).slice(0,-1).map(p=>[p.x,p.y]);
 let pts=outline.map(([x,y])=>[x,y,winZ(x,y,s)]);
 mappedPoly(outline,(x,y)=>[x,y,winZ(x,y,s)+s*.002],mats.glass,name);
 tube(pts,.0045,mats.chrome,name+'_chrome',true,car,false);return pts;}
''' +s[b:]
s=s.replace("[[-.714,.976],[-.527,1.123],[-.161,1.337],[.267,1.367],[.267,.98]]","[[-.692,.989],[-.61,1.066],[-.40,1.235],[-.154,1.339],[.06,1.368],[.254,1.367],[.265,1.35],[.266,1.007],[.249,.989],[.02,.985],[-.48,.983]]")
s=s.replace("[[.332,.981],[.332,1.368],[.735,1.343],[.99,1.225],[1.158,1.043],[1.15,.983]]","[[.34,.992],[.34,1.346],[.354,1.365],[.53,1.358],[.749,1.331],[.968,1.234],[1.12,1.115],[1.155,1.069],[1.155,1.006],[1.13,.992],[.7,.988]]")
s=s.replace("[[1.20,.985],[1.203,1.105],[1.455,.994]]","[[1.208,1.005],[1.211,1.073],[1.26,1.067],[1.406,1.009],[1.36,1.00]]")
# Hood lines now lie on the reshaped sheet metal.
s=s.replace("deck(x)-.07+.07*Math.sqrt(1-q*q)+.002","topY(x,z)+.002")
s=s.replace("deck(x)-.07+.07*Math.sqrt(1-q*q)+.0015","topY(x,z)+.0015")
# Eliminate antler lines; resting tandem wipers, low down by the cowl.
a=s.index(' for(const s of [-1,1])tube([[-.753');b=s.index(' for(let j=0;j<8;',a)
s=s[:a]+''' function onGlass(x,z,h=.014){let q=z/roofW(x);return[x,roof(x)+.014*(1-q*q)+.005+h,z]}
 // Both arms/blades point to the driver's side (+Z). Separate spindle, arm and aero blade.
 for(const [i,w] of [
 {pivot:[-.77,-.36],elbow:[-.721,-.18],joint:[-.718,.02],ends:[[-.749,-.24],[-.687,.33]]},
 {pivot:[-.77,.26],elbow:[-.735,.43],joint:[-.711,.54],ends:[[-.745,.31],[-.678,.75]]}
 ].entries()){
 let pp=onGlass(...w.pivot,.008);ball(pp,[.012,.007,.012],mats.black,'wiper_spindle_'+i);
 tube([onGlass(...w.pivot,.010),onGlass(...w.elbow,.013),onGlass(...w.joint,.019)],.005,mats.black,'tandem_wiper_arm_'+i,false,car,false);
 let a=w.ends[0],b=w.ends[1],points=[];for(let k=0;k<=24;k++){let t=k/24;points.push(onGlass(a[0]+(b[0]-a[0])*t-.007*Math.sin(t*Math.PI),a[1]+(b[1]-a[1])*t,.012));}
 tube(points,.007,mats.black,'aero_wiper_blade_'+i,false,car,false);
 }
''' +s[b:]
# Geometry contour details less toy-like: tapered lenses with cover and recessed projector.
s=s.replace("[[.502,.823],[.841,.86],[.848,.74],[.788,.696],[.499,.682]]","[[.48,.795],[.565,.815],[.853,.831],[.878,.807],[.870,.713],[.805,.692],[.477,.681]]")
s=s.replace("const z=.722*s,y=.783,x=frontX(z,y)-.032;","const z=.745*s,y=.772,x=frontX(z,y)-.018;")
s=s.replace(".051,.008,mats.chrome,'projector_bezel'",".041,.004,mats.chrome,'projector_bezel'")
s=s.replace("[.014,.043,.043]","[.006,.036,.036]")
s=s.replace(".57*s,.752",".570*s,.743").replace(".752,.57*s",".743,.570*s")
s=s.replace(".030,.007,mats.chrome,'high_beam_reflector'",".029,.003,mats.chrome,'high_beam_reflector'")
s=s.replace(".516+k*.024",".503+k*.027").replace(".709+(k>8?(k-8)*.013:0)",".699+(k>9?(k-9)*.018:0)")
s=s.replace(" // washer cover below lamp"," face([[.493,.714],[.68,.725],[.855,.752],[.858,.804],[.737,.803],[.538,.783]].map(([z,y])=>[z*s,y]),true,new T.MeshPhysicalMaterial({color:0xbacbd4,transparent:true,opacity:.29,roughness:.14,metalness:.1,side:T.DoubleSide}),'headlight_clear_cover',.038);\n // washer cover below lamp")
# fog intake round inner corners
s=s.replace("[[.50,.50],[.829,.50],[.851,.319],[.477,.315]]","[[.505,.471],[.817,.477],[.844,.432],[.843,.328],[.817,.315],[.515,.315],[.491,.335]]")
s=s.replace("fz=.724*s,fy=.405","fz=.733*s,fy=.397")
s=s.replace(".060,.008,mats.chrome,'round_foglamp_trim'",".047,.005,mats.chrome,'round_foglamp_trim'")
s=s.replace("[.013,.047,.047]","[.005,.039,.039]")
# Less chunky grille.
s=s.replace(".013,true,.02",".007,true,.016").replace(".008,false,.025",".0035,false,.025").replace(".009,false,.022",".004,false,.022")
s=s.replace(".0058,mats.chrome,'Audi_four_rings'",".0043,mats.chrome,'Audi_four_rings'")
# remove obsolete creases and floating handles after changing skin
s=s.replace("s*.900],[.084","s*(sideZ(x,.803)+.002)],[.084").replace("s*.916],[.076","s*(sideZ(x,.81)+.013)],[.076")
s=s.replace("tube([[-1.98,.816,s*.884],[-1.46,.84,s*.915],[-.72,.86,s*.90],[.35,.879,s*.898],[1.41,.89,s*.904],[2.15,.855,s*.861]],.002,mats.paint,'shoulder_crease');","let crease=[];for(let i=0;i<=100;i++){let x=-2.04+4.19*i/100,y=deck(x)-.127;crease.push(deform(x,y,s*(sideZ(x,y)+.001)))}tube(crease,.0014,mats.paint,'pressed_shoulder_line',false,car,false);")
# Plate texture is custom photo-traced vector code, no system typeface.
s=s.replace("let tx=textTexture(text,opts);","let tx=opts.plate?window.makeXiaobaiPlate(T):textTexture(text,opts);")
s=s.replace("{bg:'#084ba5',border:true,font:'500 172px \"Arial Narrow\", \"PingFang SC\", sans-serif'}","{bg:'#084ba5',plate:true}")
(p/'model.js').write_text(s)
