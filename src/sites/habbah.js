import { BufferGeometry, Float32BufferAttribute, Group, FrontSide } from 'three';
import { definePalette } from '../hero/palette.js';
import { drawing, sample, tau } from '../hero/draw.js';
import { CanvasTexture, Color, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial } from 'three';
function contactShadow(p, { w, h, x = 0, z = 0, alpha = .4, color = '#2a2237' }) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(.38, 'rgba(255,255,255,.82)');
  g.addColorStop(.70, 'rgba(255,255,255,.34)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new CanvasTexture(cv);
  tex.needsUpdate = true;
  const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({
    map: tex, color: new Color(color), transparent: true, opacity: alpha,
    depthWrite: false, side: 2,
  }));
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, 0.02, z);
  m.renderOrder = -3;
  return m;
}

const day = definePalette({
  line:'#ffffff', lineDim:'#ffe4cd', face:'#140d15', faceRim:'#61313c', warm:'#ec985e', warmHot:'#ffce9f', water:'#d68c67',
  skyBase:'#cbb9c1',skyBand:'#f5e6e5',glow:'#ffc39e',glowDir:[-.8,.05,.32],glowPower:.23,
  groundNear:'#a78c95',groundFar:'#f2e7e9',contact:'#4b2c37',groundLightSide:.36,shadowColor:[.105,.048,.062],shadowAlpha:.50,
  gridColor:'#fff',gridOpacity:0,clear:'#eee4e3',exposure:1,bloom:{strength:.10,radius:.16,threshold:.97},grade:{vignette:.05,grain:.006},
});
const night = definePalette({
  ...day, line:'#ffffff', lineDim:'#ffd6bc', face:'#100a11', faceRim:'#542a37',
  skyBase:'#201823',skyBand:'#3c2931',glow:'#dc9568',glowPower:.42,groundNear:'#30202a',groundFar:'#362630',contact:'#0e0710',
  shadowColor:[.007,.002,.005],shadowAlpha:.55,clear:'#201823',bloom:{strength:.13,radius:.16,threshold:.96},grade:{vignette:.11,grain:.008},
});
const roastRim={light:'#71403c',mid:'#61313c',dark:'#442233'};
const roastGlow={light:'#efb784',mid:'#ffbd96',dark:'#ee9f88'};

function createBean(p) {
  const d = drawing();
  const art = new Group();
  d.root.add(art);
  const center = 7.6;
  art.position.y = center;
  const rotation = -.43;
  art.rotation.set(-.12,-.25,rotation);
  function shell(lat, az, expand=1) {
    const y=8.3*Math.sin(lat), w=4.87*Math.cos(lat)*(1+.105*Math.sin(2*lat+.2)+.038*Math.cos(5*lat));
    const u=Math.cos(az), v=Math.sin(az);
    const crease=.20*Math.sin(lat*3.8+.45)+.10*Math.sin(lat*6.2-.8)-.07;
    const groove=Math.exp(-Math.pow((u-crease)/(.09+.045*Math.cos(lat)),2)) * Math.pow(Math.max(v,0),5);
    const z=Math.cos(lat)*(v*(v>0 ? 3.35 : 2.52))*(1+.09*Math.sin(lat*2.5+az)) - 1.70*groove*Math.pow(Math.cos(lat),1.2);
    const x=w*u+.51*Math.sin(lat*1.6)+.19*Math.sin(lat*4.1);
    return [x*expand,y*expand,z*expand];
  }
  const verts=[],indices=[];
  const bands=78, ribs=124;
  for(let i=0;i<=bands;i++) for(let j=0;j<=ribs;j++) verts.push(...shell((i/bands-.5)*Math.PI,j/ribs*tau));
  for(let i=0;i<bands;i++) for(let j=0;j<ribs;j++) {
    const k=i*(ribs+1)+j; indices.push(k,k+ribs+1,k+1,k+ribs+1,k+ribs+2,k+1);
  }
  const g=new BufferGeometry();
  g.setAttribute('position',new Float32BufferAttribute(verts,3)); g.setIndex(indices);g.computeVertexNormals();
  const skin=d.face(art,g,{from:.15,to:.44,base:p.face,rim:p.face,key:[-.55,.35,.8]});
  skin.material.side = FrontSide;
  const cl=(lat)=>0.20*Math.sin(lat*3.8+0.45)+0.10*Math.sin(lat*6.2-0.8)-0.07;
  for (const [i,az] of [0,Math.PI].entries()) {
    d.stroke(art,sample(150,t=>shell((t-.5)*Math.PI*.995,az,1.016)),{from:.06,to:.30,color:p.line,opacity:1,head:.0});
  }
  for (const [i,az] of [Math.PI*.5,Math.PI*1.5].entries()) {
    d.stroke(art,sample(96,t=>shell((t-.5)*Math.PI*.72,az,1.014)),{from:.10+i*.03,to:.34+i*.03,color:p.lineDim,opacity:.62,head:.0});
  }
  for (const [i,off] of [[0,.02],[1,.105],[2,.19]].entries()) {
    const line=sample(190,t=>{
      const lat=(t-.5)*Math.PI*.985;
      return shell(lat,Math.acos(cl(lat)+off),1.03);
    });
    d.stroke(art,line,{from:.18+i*.03,to:.44+i*.03,color:i===0?p.line:p.lineDim,opacity:i===0?1:.85,head:.0});
  }
  for (let i=0;i<22;i++) {
    const u=i/21;
    const az=.16+2.55*u+.04*Math.sin(i*1.7);
    const lat0=-1.18+0.22*Math.sin(i*2.1), lat1=1.14-0.20*Math.cos(i*1.4);
    d.stroke(art,sample(130,t=>{
      const lat=lat0+(lat1-lat0)*t;
      return shell(lat,az,1.014);
    }),{from:.06+i*.009,to:.40+i*.009,color:i%3===0?p.lineDim:p.line,opacity:i%3===0?.72:1,head:.0});
  }
  d.root.add(contactShadow(p,{w:13,h:9,alpha:.30,color:'#7a5260'}));
  d.root.add(contactShadow(p,{w:7.5,h:4.5,alpha:.62,color:'#432634'}));
  return {root:d.root,setBuild:d.setBuild,setPower(){},setIdle(t){ art.position.y=center+.15*Math.sin(t*.8); art.rotation.y=-.25+.057*Math.sin(t*.47); }};
}
const createSite = (palette) => ({
  id:'habbah',palette,createObject:createBean,introTo:.72,introSeconds:2.6,
  wideRadiusLtr:1.11,wideTargetXLtr:.19,narrowRadius:.70,narrowRadiusLtr:.73,narrowTargetY:-.50,narrowTargetYLtr:-.66,
  shots:[{p:0,r:33.0,elev:.26,az:.13,tx:.34,ty:7.3},{p:.48,r:32.0,elev:.40,az:.54,tx:.21,ty:7.3},{p:1,r:32.4,elev:.28,az:-.31,tx:.18,ty:7.2}],
});
export const forRoast = (id) => ({
  site:createSite({...day,faceRim:roastRim[id]||day.faceRim, glow:roastGlow[id]||day.glow}),
  darkSite:createSite({...night,faceRim:roastRim[id]||night.faceRim,glow:roastGlow[id]||night.glow}),
});
