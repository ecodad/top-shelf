import { advanceDrink } from './physics.js';

const sun = { kind: 'sunscreen', x: 41, y: 43 };
const lamp = { kind: 'lantern', x: 60, y: 41 };
export const beach = {
  id: 'santa', name: 'Santa Monica Beach Bar', blurb: 'Ride the breeze by the pier',
  accent: '#68ffec',
  table: {
    rim: ['#137473','#9fffee','#287874'], top: ['#68301f','#994a2a','#b76038'],
    apron: ['#306663','#112b36'], line: '#65ffee',
    glowFar: 'rgba(255,180,80,.23)', glowNear: 'rgba(37,238,225,.15)',
  },
  levels: [
    { name: 'Golden Hour', note: 'Aim left to offset the breeze', orders: [5,6,5,5,6],
      fail: 88, deal: [2,4], wind: [32] },
    { name: 'Pier Pressure', note: 'Cross the wave, then merge for 2×', orders: [5,6,5,7,6,5],
      fail: 86, deal: [2,4], wind: [-56], props: [sun] },
    { name: 'Changing Tides', note: 'Wind flips every four slides', orders: [6,7,6,6,7,6],
      fail: 84, deal: [2,5], wind: [48,-48], every: 4, props: [lamp] },
    { name: 'Sunset Rush', note: 'Watch for stronger gusts', orders: [6,7,6,8,6,7],
      fail: 83, deal: [3,5], wind: [-32,72,-72,32], every: 4,
      props: [sun,{ ...lamp, x: 91, y: 28 }] },
    { name: 'Last Call on the Pier', note: 'Wind flips every three slides', orders: [6,7,8,6,7,6,8],
      fail: 85, deal: [3,5], wind: [72,-40,40,-72], every: 3,
      props: [{ ...lamp, x: 50, y: 41 },{ ...sun, x: 9, y: 64 },{ ...sun, x: 91, y: 19 }] },
  ],
  song: {
    bpm: 132, swing: .5, lead: 'surf',
    bars: [
      { bass: [52,59,64,59], chord: [55,59,64] },
      { bass: [48,55,60,55], chord: [55,60,64] },
      { bass: [50,57,62,57], chord: [54,57,62] },
      { bass: [47,54,59,54], chord: [54,57,63] },
    ],
    melody: [[0,0,76,1],[0,1,71,.5],[0,1.5,74,.5],[0,2,76,1],[0,3,79,.5],
      [1,0,76,1],[1,1,72,.5],[1,1.5,71,.5],[1,2,67,1.5],
      [2,0,69,.5],[2,.5,74,.5],[2,1,78,1],[2,2,76,.5],[2,2.5,74,1],
      [3,0,71,1],[3,1,66,.5],[3,1.5,69,.5],[3,2,71,1],[3,3,75,.5]],
  },
  paintBackdrop(c, v, level = 0) {
    const { w,h,u,cx,gw } = v, horizon = v.farY + 32*u;
    const sky = c.createLinearGradient(0,0,0,horizon);
    sky.addColorStop(0,['#126db5','#3f4b9c','#522990','#241856','#070d35'][level]);
    sky.addColorStop(.69,['#70d8ed','#ff8165','#f06baf','#954fbb','#223f89'][level]);
    sky.addColorStop(1,['#ffe898','#ffcf64','#ffa56a','#ff7864','#9672c4'][level]);
    c.fillStyle=sky; c.fillRect(0,0,w,horizon);
    c.save(); c.translate(cx-gw/2,horizon); c.scale(u,u);
    function dot(x,y,r,color) {
      c.fillStyle=color; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
    }
    if (level>=3) for(let i=0;i<90;i++) dot(i*137%390,-(i*i*17%290),.9,'#ffffff99');
    c.shadowColor='#ffdc81'; c.shadowBlur=26*u;
    dot(32,[-87,-62,-44,-13,-87][level],level===4?15:24,level===4?'#daffff':'#fff4b1');
    c.shadowBlur=0;
    c.fillStyle='#192449'; c.fillRect(208,-25,600,6);
    for(let i=220;i<800;i+=18)c.fillRect(i,-22,4,27);
    c.translate(349,-52);
    c.scale(.78,.78);
    c.strokeStyle='#262349'; c.lineWidth=3;
    c.beginPath(); c.arc(0,0,42,0,7); c.stroke();
    for(let i=0;i<16;i++){
      c.rotate(Math.PI/8); c.fillStyle='#342850'; c.fillRect(-.8,0,1.6,42);
      dot(0,42,4,level<3?'#a23950':i%2?'#fff49a':'#68fffb');
    }
    dot(0,0,6,'#ffb854');
    c.fillStyle='#242145'; c.fillRect(-3,0,6,50);
    c.restore();
    const water=c.createLinearGradient(0,horizon,0,h);
    water.addColorStop(0,level<3?'#117997':'#163763'); water.addColorStop(1,'#08122d');
    c.fillStyle=water;c.fillRect(0,horizon,w,h-horizon);
    c.fillStyle='#a5fff84d';
    for(let i=0;i<420;i++)c.fillRect(i*137%w,horizon+(i*i*13%330)*u,(5+i%21)*u,u);
  },
};

export function forecast(lv, shots) {
  const block = lv.every ? Math.floor(shots/lv.every) : 0;
  const phase = shots%8;
  return {
    wind: lv.wind[block%lv.wind.length],
    left: lv.every ? lv.every-shots%lv.every : 0,
    gate: lv !== beach.levels[0] && phase<3
      ? { x: [30,70,50][Math.floor(shots/8)%3], y: 95, width: 24, left: 3-phase } : null,
  };
}

export function trajectory(world, shot) {
  const b = {...shot}, path = [shot];
  for (let i=0; i<360; i++) {
    advanceDrink(b,world,1/240);
    const hit = b.y<b.r || b.x<b.r || b.x>world.W-b.r ||
      world.bodies.some(o => (o.x-b.x)**2+(o.y-b.y)**2 <= (o.r+b.r)**2);
    if (hit || !b.sliding || i%5===0) path.push({...b});
    if (hit || !b.sliding) break;
  }
  return path;
}
