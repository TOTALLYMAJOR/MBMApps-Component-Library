/* Offline audit and unit tests. No browser or GPU needed for these checks.
   The real shaders and UI are tested separately in WebGL 2. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {createHash}=require('node:crypto');
const read=file=>fs.readFileSync(__dirname+'/'+file,'utf8');
const html=read('MBMApps-Lunar.html');
assert.equal(createHash('sha256').update(html).digest('hex'),
 'cb7b9191293b8a5bdbe9f448f63b8fc9b2488942d805e1b35156867f4c0588ad');
const js=html.split('<script>')[1].split('</script>')[0];
new Function(js);
assert.doesNotMatch(html,/<(?:video|img|image|audio|iframe|object|embed|source|link)\b|\b(?:src|href)\s*=|data:|base64|url\s*\(|\b(?:fetch|import|require|XMLHttpRequest|WebSocket|EventSource|new Image)\b|https?:\/\//i);
console.log('No media elements, external imports, encoded assets or network references.');
const graphics=js;
const math=graphics.slice(graphics.indexOf('const {sin'),graphics.indexOf('function shader'));
const terrain=js.slice(js.indexOf('function altitude('),js.indexOf('function makeLand'));
const noise=graphics.slice(graphics.indexOf('const noise='),graphics.indexOf('texture(0);'));
assert.doesNotMatch(html,/lusion|lettering|typography|typeCanvas|fillText|id="logo"|<h1/i);
assert.equal(html.split('<body>')[1].split('<script>')[0].replace(/<[^>]*>/g,'').trim(),'');
console.log('No visible words in the scene or settings.');
const experience=js.slice(js.indexOf('const marks='),js.indexOf('}catch(e){console.error(e);'));
const stubs=`
 const events={},elements={},vis=new Set();
 let next,draws=0,pixels=0;
 const noop=()=>{};
 const addEventListener=(k,f)=>events[k]=f;
 function $(id){return elements[id]??={style:{},setPointerCapture:noop,focus:noop,hidden:true,setAttribute:noop,addEventListener}}
 const document={body:{classList:{add(x){vis.add(x)},contains(x){return vis.has(x)},toggle(x){if(vis.has(x))vis.delete(x);else vis.add(x)},remove(x){vis.delete(x)}}},addEventListener};
 const W=$('world'),uniforms={},mainPass={resize:noop},bloomPass={resize:noop};
 const renderScene=()=>{draws++; pixels=W.width*W.height};
 const requestAnimationFrame=f=>next=f;
 const matchMedia=()=>({matches:false});
 let innerWidth=1314,innerHeight=906,devicePixelRatio=1;`;
const tests=`
 for(const end of [23.55,23.9]){
   let prev=0;
   for(let i=0;i<=300;i++){let x=reveal(21+i/100,end);assert(x>=prev&&x<=1);prev=x}
   assert.equal(prev,1);
 }
 let time=0;function frames(n){for(let i=0;i<n;i++)next(time+=1000/60)}
 frames(130);assert(move>2&&move<2.2);
 freeze(true);let t0=move;frames(4);assert.equal(t0,move);
 events.wheel({preventDefault:noop,deltaY:150,deltaMode:0});frames(80);assert(move>t0);
 const pointer={pointerId:1,clientX:712,clientY:450,pointerType:'mouse'};
 events.pointerdown(pointer);events.pointermove({...pointer,clientX:201});events.pointerup(pointer);frames(90);assert(yaw>1);
 const touch={...pointer,pointerType:'touch'};
 const t1=move;events.pointerdown(touch);events.pointermove({...touch,clientY:273});events.pointerup(touch);frames(80);assert(move>t1+1);
 events.pointerdown(pointer);events.pointerup(pointer);assert.equal(burst,1);assert(!paused);frames(110);assert(burst<.045);
 replay();frames(405);assert(move>6.4);frames(905);assert(Math.abs(move-4.45)<.01);
 for(let [x,y] of [[390,844],[1363,936],[940,529],[1920,1080]]){
  innerWidth=x;innerHeight=y;resize();frames(2);assert(pixels>0);assert.equal(uniforms.frame[0],x/y)
 }
 for(let i=0;i<1148;i++){let c=pose(i/100);assert(c.every(Number.isFinite));assert(c[0]>3)}
 console.log('Timeline, pause, wheel, mouse drag, touch swipe, burst, replay and resize passed with mocked drawing.');
 // Line-of-sight sample from eye to helmet at regular orbit angles.
 let blocked=0,total=0;for(let i=0;i<36;i++)for(let t of [1.72,2.7,4.45,6.43,10]){
  yaw=i*TAU/36;turnTo=yaw;mouseX=mouseY=.5;pitch=tiltTo=0;seek(t,true);frames(1);
  let [a,p,d,h]=uniforms.cam,r=d*cos(p),eye=h+d*sin(p);
  let clearance=Infinity;
  for(let k=1;k<=100;k++){
   let u=k/100;clearance=min(clearance,mix(1.65,eye,u)-altitude(sin(a)*r*u,cos(a)*r*u))
  }
  total++;if(clearance<0){blocked++;if(blocked<4)console.log('Obstructed angle',i*10,'at',t,'s',clearance)}
 }
 console.log('Clear helmet sightlines',total-blocked,'of',total);
 assert.equal(blocked,0)
`;
vm.runInNewContext([math,noise,terrain,stubs,experience,tests].join('\n'),{console,assert,clearTimeout,setTimeout});
