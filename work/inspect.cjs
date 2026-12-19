const {spawn}=require('child_process');
const fs=require('fs');
const edge=spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',['--headless','--disable-gpu','--no-first-run','--allow-file-access-from-files','--remote-debugging-port=9339','--user-data-dir='+process.cwd()+'\\work\\edge-profile','about:blank'],{windowsHide:true,stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{try{
let tabs;for(let i=0;i<50;i++){try{tabs=await (await fetch('http://127.0.0.1:9339/json')).json();break}catch{await sleep(200)}}
const ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let seq=0;const pending=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}};
const send=(method,params)=>new Promise(r=>{const id=++seq;pending.set(id,r);ws.send(JSON.stringify({id,method,params}))});
await send('Page.navigate',{url:'file:///'+process.cwd().replaceAll('\\','/')+'/outputs/index.html'});await sleep(800);
const video='file:///C:/Users/Lenovo/Downloads/WhatsApp%20Video%202026-12-19%20at%201.52.56%20PM.mp4';
const expression=`(async()=>{const v=document.createElement('video');v.muted=true;v.src=${JSON.stringify(video)};await new Promise((r,j)=>{v.onloadedmetadata=r;v.onerror=()=>j('video error')});const c=document.createElement('canvas');c.width=960;c.height=720;const ctx=c.getContext('2d');for(let i=0;i<6;i++){await new Promise(r=>{v.onseeked=r;v.currentTime=Math.min(v.duration-.05,(i+.2)*v.duration/6)});ctx.drawImage(v,(i%2)*480,Math.floor(i/2)*240,480,240)}return {duration:v.duration,width:v.videoWidth,height:v.videoHeight,png:c.toDataURL()}})()`;
const result=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});const val=result.result?.result?.value;if(!val)throw Error(JSON.stringify(result));fs.writeFileSync('work/frames.png',Buffer.from(val.png.split(',')[1],'base64'));console.log(val.duration,val.width,val.height);ws.close();
}finally{edge.kill()}})().catch(e=>{console.error(e);process.exitCode=1});
