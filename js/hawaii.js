const volcano = { kind: 'volcano', x: 50, y: 42 };
export const islandProps = { coconut: {r:6}, tiki: {r:6}, volcano: {r:8} };
const left = { kind: 'tiki', x: 9, y: 64 };
const right = { kind: 'tiki', x: 91, y: 20 };

export const hawaii = {
  id: 'hawaii', name: 'Hawaiian Tiki Bar', blurb: 'Chain merges for Island Fever',
  accent: '#ffba39', island: true, paintBackdrop,
  table: {
    rim: ['#23673c','#aece61','#164a35'], top: ['#885025','#bc7638','#935123'],
    apron: ['#704526','#311d24'], line: '#ffe663',
    glowFar: 'rgba(255,216,101,.16)', glowNear: 'rgba(255,142,68,.08)',
  },
  levels: [
    { name: 'Aloha Hour', note: 'Merge twice in one slide for +100',
      orders: [6,7,6,7,8], deal: [3,5], fail: 90,
      props: [{kind:'coconut',x:9,y:38},{kind:'coconut',x:91,y:55}] },
    { name: 'Tiki Trouble', note: 'Glowing eyes give an extra bounce',
      orders: [6,7,6,8,7,6], deal: [3,5], fail: 87,
      props: [{kind:'tiki',x:47,y:40}] },
    { name: 'Rumbling Mountain', note: 'Every 8th slide triggers an eruption',
      orders: [6,7,8,6,7,8], deal: [3,5], fail: 89, period: 8, props: [volcano] },
    { name: 'Island Inferno', note: 'Eruptions every 6 slides • watch the eyes',
      orders: [7,6,8,7,6,8,7], deal: [3,5], fail: 90, period: 6, props: [volcano,left] },
    { name: 'The Big Kahuna', note: 'Merge two Mai Tais for the Scorpion Bowl',
      orders: [7,8,7,7,8,7,9], deal: [4,6], fail: 94, period: 6, shakes: 4,
      props: [volcano,left,right] },
  ],
  song: {
    bpm: 96, swing: .54, lead: 'island',
    bars: [
      {bass:[41,48],chord:[60,65,69,72]}, // F
      {bass:[45,52],chord:[60,64,67,69]}, // Am7
      {bass:[46,53],chord:[62,65,67,70]}, // Bb6
      {bass:[48,43],chord:[60,64,67,70]}, // C7
      {bass:[41,48],chord:[60,65,69,72]},
      {bass:[38,45],chord:[60,65,69,74]}, // Dm7
      {bass:[43,50],chord:[62,65,67,70]}, // Gm7
      {bass:[48,43],chord:[60,64,67,70]},
      {bass:[46,53],chord:[62,65,70,74]},
      {bass:[46,53],chord:[61,65,70,73]}, // Bbm
      {bass:[45,48],chord:[60,65,69,72]},
      {bass:[38,45],chord:[60,65,69,74]},
      {bass:[43,50],chord:[62,65,67,70]},
      {bass:[48,43],chord:[60,64,67,70]},
      {bass:[41,48],chord:[60,65,69,72]},
      {bass:[41,48],chord:[60,65,67,69]},
    ],
    melody: [
      [0,.5,69,1],[0,1.5,72,1.5],[0,3,69,.5],[1,0,67,2],[1,2.5,64,1],
      [2,0,65,1],[2,1,67,.5],[2,1.5,70,1.5],[3,0,67,2],[3,3,64,.5],
      [4,0,65,1.5],[4,1.5,69,1],[4,3,72,.5],[5,0,74,2],[5,2.5,72,.5],
      [6,.5,70,1],[6,1.5,69,.5],[6,2,67,1.5],[7,1,64,1],[7,2,67,1],
      [8,0,74,1.5],[8,2,77,1.5],[9,0,73,2],[9,2.5,70,1],
      [10,0,72,1.5],[10,2,69,.5],[10,2.5,67,.5],[11,0,65,2],
      [12,.5,67,1],[12,1.5,70,1],[12,3,74,.5],[13,0,72,1],[13,1,70,1],
      [13,2.5,67,.5],[13,3,64,.5],[14,0,65,3],[15,2.5,60,.5],[15,3,65,.5],
      // A second chorus answers the opening phrase with a higher melody.
      [16,0,72,1.5],[16,2,69,1],[16,3,65,.5],[17,.5,64,1],[17,2,67,1.5],
      [18,0,70,1],[18,1.5,74,1.5],[18,3,70,.5],[19,0,67,2],[19,2.5,64,1],
      [20,.5,69,.5],[20,1,72,1],[20,2,77,1.5],[21,0,76,.5],[21,.5,74,2],
      [22,0,70,1],[22,1,67,1],[22,2.5,62,1],[23,0,64,1.5],[23,2,67,1],
      [24,0,70,.5],[24,.5,74,1.5],[24,2.5,77,1],[25,0,77,1],[25,1.5,73,1],[25,3,70,.5],
      [26,0,69,1.5],[26,2,72,1],[27,.5,65,1],[27,2,69,1],[27,3,72,.5],
      [28,0,74,1],[28,1.5,70,1],[28,3,67,.5],[29,0,64,1],[29,1,67,.5],[29,1.5,70,1],
      [30,0,69,1],[30,1.5,67,.5],[30,2,65,2],[31,2,60,.5],[31,3,64,.5],
    ],
  },
};
hawaii.song.bars = hawaii.song.bars.concat(hawaii.song.bars);

// Switch when the next glass is ready so the third launch keeps its preview.
export function prepareTikis(world, shots) {
  let index = 0;
  for (const b of world.bodies) if (b.kind === 'tiki') {
    b.lit = (Math.floor(shots/3) + index++) % 2 === 0;
  }
}

export function erupt(world) {
  const peak = world.bodies.find(b => b.kind === 'volcano');
  for (const b of world.bodies) {
    if (b.fixed) continue;
    const dx = b.x-peak.x, dy = b.y-peak.y, d = Math.hypot(dx,dy);
    if (!d || d >= 54) continue;
    const push = (54-d)*4.3/d;
    b.vx += dx*push;
    b.vy += dy*push;
    b.sliding = false;
  }
  return peak;
}

export const tips = [0,0,100,250,500,1000];

function oval(c,x,y,w,h,color) {
  c.fillStyle=color;
  c.beginPath(); c.ellipse(x,y,w,h,0,0,Math.PI*2); c.fill();
}
function shape(c,color,...points) {
  c.fillStyle=color;
  c.beginPath();
  for (const [x,y] of points) c.lineTo(x,y);
  c.closePath(); c.fill();
}

function paintBackdrop(c,v,level=0) {
  const horizon=v.farY+34*v.u;
  const sky=c.createLinearGradient(0,0,0,horizon);
  sky.addColorStop(0,['#047fab','#135d99','#473784','#35185f','#060e32'][level]);
  sky.addColorStop(1,['#9bfff0','#ffe98d','#ffa971','#ff7274','#654184'][level]);
  c.fillStyle=sky;c.fillRect(0,0,v.w,horizon);
  const sea=c.createLinearGradient(0,horizon,0,v.h);
  sea.addColorStop(0,level<3?'#0dada5':'#12577a');sea.addColorStop(1,'#052438');
  c.fillStyle=sea;c.fillRect(0,horizon,v.w,v.h);
  c.save();c.translate(v.cx,horizon);c.scale(v.u,v.u);
  for(let i=1;i<250;i++) {
    oval(c,(i*137%433)-216,i*i%334,3+i%12,.7,'#b0fff850');
    if(level>2) oval(c,i*71%400-200,-(i*i%330),.75,.75,'#ffedccaa');
  }
  oval(c,-171,-46,23,23,level===4?'#fffbe4':'#ffda66');
  shape(c,'#153e4d',[40,0],[117,-30],[143,-71],[163,-71],[186,-38],[245,0]);
  shape(c,'#277258',[87,0],[150,-66],[136,-26],[179,0]);
  if(level>=2) {
    shape(c,'#ff672d',[142,-71],[164,-71],[175,-42],[156,-61],[151,-48]);
    oval(c,153,-71,12,3,'#ffe870');
    if(level===4) for(let i=0;i<28;i++) oval(c,153+Math.sin(i)*i,-74-i*.92,1,2,'#ffb441');
  }
  for (const side of [-1,1]) {
    c.save();c.scale(side,1);
    shape(c,'#0c4944',[146,0],[204,-39],[240,0]);
    for(let i=0;i<6;i++) {
      c.save();c.translate(197,-289);c.rotate(.2+i*.25);
      shape(c,'#0a453e',[0,0],[-39,-7],[-84,13],[-43,4],[-30,1]);c.restore();
    }
    c.restore();
  }
  for(let i=0;i<6;i++) {
    c.fillStyle=i%2?'#95f4ed':'#53bbc7'; c.fillRect(173+i*2,-24+i,2,25);
  }
  oval(c,179,0,10,2,'#c3ffff');
  c.restore();
}

export function bamboo(c,project,u) {
  for(let i=0;i<12;i++) {
    const x=i*100/12;
    const a=project(x,0), b=project(x,132);
    c.strokeStyle='#4c260c55'; c.lineWidth=2*u;
    c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
    c.strokeStyle='#ffdd8533';c.lineWidth=4*u;
    c.beginPath();c.moveTo(a.x+5*u,a.y);c.lineTo(b.x+6*u,b.y);c.stroke();
    for(let y=8+i*37%46;y<132;y+=52) {
      const p=project(x,y),q=project(x+100/12,y);
      c.fillStyle='#542e194d'; c.fillRect(p.x,p.y,q.x-p.x,3*u);
      c.fillStyle='#ffe5a654'; c.fillRect(p.x,p.y+3*u,q.x-p.x,u);
    }
  }
}

// Source rectangles exclude the transparent gutters. Align the feet with the
// collision circle and keep the illustrated silhouette above the contact point.
const frames = {
  coconut: [74,32,526,563],
  tiki: [731,10,417,590],
  volcano: [26,651,590,577],
  torch: [830,627,203,618],
};
const sprites = {};
export function loadIslandArt(file) {
  const image = new Image();
  image.onload = () => {
    for (const [key,[x,y,w,h]] of Object.entries(frames)) {
      const tile = document.createElement('canvas');
      const scale = 224/Math.max(w,h);
      tile.width = Math.round(w*scale);
      tile.height = Math.round(h*scale);
      const ctx = tile.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(image,x,y,w,h,0,0,tile.width,tile.height);
      sprites[key] = tile;
    }
  };
  image.src = file;
}

function glow(c,x,y,r,color) {
  const light = c.createRadialGradient(x,y,0,x,y,r);
  light.addColorStop(0,color);
  light.addColorStop(1,'rgba(255,144,0,0)');
  oval(c,x,y,r,r,light);
}

// Draw in units of one collision radius so the base matches the aim guide.
export function islandProp(c,b,p,r,time,remaining,burst) {
  c.save();c.translate(p.x,p.y);c.scale(r/100,r/100);
  oval(c,0,14,104,40,'#27151985');
  const ink='#27182a';
  const sprite = sprites[b.kind];
  if (sprite) {
    const width = b.kind === 'coconut' ? 229 : 212;
    const height = width*sprite.height/sprite.width;
    const x = b.kind === 'coconut' ? -100 : -width/2;
    const y = 42-height;
    if (b.kind === 'volcano') {
      const hot = remaining <= 2 || burst > 0;
      for (let i=0;i<(hot ? 6 : 2);i++) {
        const t = (time*.85+i/6)%1;
        oval(c,Math.sin(t*5)*19,y+45-124*t,11+t*19,13+t*17,'rgba(230,220,210,'+(.76*(1-t))+')');
      }
      if (hot) glow(c,0,y+60,152+18*Math.sin(time*10),'#ff541b');
    }
    c.imageSmoothingQuality = 'high';
    c.drawImage(sprite,x,y,width,height);
    if (b.lit) {
      for (const eye of [-47,46]) {
        glow(c,eye,y+133,40+4*Math.sin(time*6),'#ffda00');
        oval(c,eye,y+133,15,16,'#fff777');
        oval(c,eye-3,y+129,7,7,'#fff');
      }
    }
    if (b.kind === 'volcano' && burst>0) {
      const t = 1-burst;
      for (let i=0;i<18;i++) {
        oval(c,Math.sin(i*7)*160*t,y+55-560*t*(1-t)-i*2,7*burst,12*burst,i%2?'#ff5d19':'#fff66b');
      }
    }
  } else if(b.kind==='coconut') {
    oval(c,0,-30,98,88,ink); oval(c,0,-30,89,79,'#834021');
    oval(c,-14,-43,72,59,'#ae6031');
    oval(c,-18,-78,66,38,'#fff6c9');oval(c,-18,-78,49,25,'#74391c');
    for(let i=0;i<4;i++) oval(c,-63+i*35,-11,4,14,'#58281c');
  } else if(b.kind==='tiki') {
    const eyes=b.lit?'#fff965':'#321930';
    c.lineWidth=9;c.strokeStyle=ink;
    c.beginPath();c.roundRect(-89,-166,178,198,31);c.fillStyle='#ac5328';c.fill();c.stroke();
    c.fillStyle='#693121';c.fillRect(-81,-119,162,128);
    for(const side of [-1,1]) {
      c.save();c.scale(side,1);
      shape(c,'#ffc44f',[1,-118],[80,-151],[80,-117],[1,-91]);
      shape(c,'#ed9240',[74,-63],[27,-52],[74,-27]);
      if(b.lit){c.shadowBlur=13;c.shadowColor='#ffce1f'}
      oval(c,42,-81,24,19,eyes);c.restore();
    }
    shape(c,'#ffb442',[0,-114],[-21,-52],[21,-52]);
    c.fillStyle=ink;c.fillRect(-56,-38,112,43);
    for(let i=0;i<5;i++) {
      c.fillStyle='#fff2b3';c.fillRect(-50+i*21,-34,16,15);c.fillRect(-50+i*21,-13,16,14);
    }
    oval(c,0,24,81,9,b.lit?'#ffcc41':'#ae6232');
  } else {
    const hot=remaining<=2||burst>0;
    for(let i=0;i<(hot?6:2);i++) {
      const t=(time*.85+i/6)%1;
      oval(c,Math.sin(t*5)*19,-97-90*t,11+t*19,13+t*17,'rgba(245,230,198,'+(.7*(1-t))+')');
    }
    shape(c,ink,[-104,8],[-61,-56],[-38,-111],[38,-111],[64,-59],[104,8],[60,32],[-61,32]);
    shape(c,'#615066',[-90,4],[-29,-98],[28,-98],[89,6],[44,22],[-36,22]);
    shape(c,'#42374c',[-75,2],[-20,-69],[-40,13],[54,-10],[35,17]);
    shape(c,hot?'#ffb32c':'#f35325',[-40,-104],[40,-104],[60,-48],[21,-77],
      [14,-41],[0,-24],[7,-67],[-11,-83],[-66,-29]);
    oval(c,0,-105,43,15,ink);oval(c,0,-105,35,10,hot?'#fff868':'#ff7129');
    if(burst>0) for(let i=0;i<18;i++){
      const t=1-burst;
      oval(c,Math.sin(i*7)*160*t,-105-520*t*(1-t)-i*2,6*burst,11*burst,i%2?'#ff5d19':'#fff66b');
    }
  }
  c.restore();
}

export function islandHud(c,v,g,lv,label) {
  const u=v.u, t=g.time;
  c.save();c.translate(v.cx,v.farY-18*u);c.scale(u,u);
  for(const side of [-1,1]) {
    const x=side*172, y=side===1?71:112;
    if (sprites.torch) {
      const h = 110, w = h*sprites.torch.width/sprites.torch.height;
      const flicker = Math.sin(t*7+side)+.55*Math.sin(t*13);
      glow(c,x,y-10,36+3*flicker,'rgba(255,175,35,.86)');
      c.imageSmoothingQuality = 'high';
      c.drawImage(sprites.torch,x-w/2,y-28,w,h);
      glow(c,x,y-9,11+2*flicker,'#fffabb');
      continue;
    }
    c.fillStyle='#693320';c.fillRect(x-3,y,6,54);
    shape(c,'#b86824',[x-9,y-3],[x+9,y-3],[x+4,y+11],[x-4,y+11]);
    c.save();c.shadowBlur=13;c.shadowColor='#ff9415';
    shape(c,'#ff8014',[x-7,y],[x+4*Math.sin(t*9),y-23],[x+7,y]);
    oval(c,x,y-4,4,6,'#fff589');c.restore();
  }
  c.fillStyle='#202037';c.beginPath();c.roundRect(-183,-13,366,26,13);c.fill();
  label('Island Fever',-135,0,12,'#fff0bc',0);
  for(let i=0;i<5;i++){
    const x=-82+i*16;
    for(let j=0;j<5;j++) oval(c,x+4*Math.sin(j*1.257),4*Math.cos(j*1.257),3,3,
      i<g.chain?'#ff5881':'#625671');
    oval(c,x,0,2.5,2.5,i<g.chain?'#fff58a':'#99849e');
  }
  const info=[];
  if(lv.period) info.push('Eruption '+(lv.period-g.launches%lv.period));
  if(lv.props.some(p=>p.kind==='tiki')) info.push('Tiki flip '+(3-g.tikiShots%3));
  label(info.join('   •   ') || '2 merges in one slide = +100',82,0,12,'#ffdb73',0);
  c.restore();
}
