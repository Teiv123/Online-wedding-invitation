var Q={};
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
function P(u){return new URL(u).searchParams}
function inj(s){return '<script>(function(){var S="'+s+'",f=window.fetch;window.ERR=[];window.fetch=function(u,o){u=String(u&&u.url||u);if(u.indexOf("script.google.com")>-1||u.indexOf("chatgpt.site")>-1)return Promise.resolve(new Response(\'{"ok":true,"wishes":[]}\',{headers:{"content-type":"application/json"}}));return f.apply(this,arguments)};addEventListener("error",function(e){if(e.message)ERR.push(e.message)});addEventListener("unhandledrejection",function(e){ERR.push("rej "+(e.reason&&e.reason.message))});window.open=function(){return null};'
+'if(S=="chan"){var p=HTMLMediaElement.prototype.play,n=0;HTMLMediaElement.prototype.play=function(){if(this.tagName=="AUDIO"&&!window.TAPPED)return Promise.reject(new DOMException("NotAllowed","NotAllowedError"));return p.apply(this,arguments)}}'
+'if(S=="cu"){delete window.DecompressionStream;delete Object.hasOwn;delete Element.prototype.replaceChildren;delete String.prototype.replaceAll}'
+'})()<\/script>'}
function old(t){return t.replace(/inset:[^;}]*;?/g,'').replace(/[\w-]+:[^;{}]*\d(?:s|d)vh[^;{}]*;?/g,'').replace(/aspect-ratio:[^;}]*;?/g,'')}
var bw={};
function pace(key,body,rate){ // mọi file của một lượt thử dùng chung băng thông
  var r=body.getReader(),rest=null; /* chia nhỏ 8 KB để các file tải song song công bằng */
  return new ReadableStream({pull:async function(c){
    if(!rest||!rest.length){var x=await r.read();if(x.done){c.close();return}rest=x.value}
    var k=rest.subarray(0,8192);rest=rest.subarray(8192);
    var b=bw[key]||(bw[key]={t:0}),now=Date.now();b.t=Math.max(b.t,now)+k.length/rate;
    await new Promise(function(z){setTimeout(z,b.t-now)});try{c.enqueue(k)}catch(e){}
  },cancel:function(){r.cancel()}},{highWaterMark:0});
}
self.addEventListener('fetch',function(e){e.respondWith((async function(){
  var u=new URL(e.request.url),page;
  if(e.request.mode==='navigate'&&u.pathname.indexOf('/thu/k')===0)page=u;
  else{var c=e.clientId&&await self.clients.get(e.clientId);if(!c||new URL(c.url).pathname.indexOf('/thu/k')!==0)return fetch(e.request);page=new URL(c.url)}
  var q=page.searchParams,set=q.get('set'),s=q.get('s'),key=q.get('id'),pre=set==='moi'?'/thu/moi':'';
  if(e.request.mode==='navigate'){
    if(q.get('p')==='diag')return new Response('<meta charset=utf-8><body style="font:12px monospace;white-space:pre"><audio id=a preload=auto src="'+q.get('f')+'"></audio><script>var t=performance.now(),a=document.getElementById("a"),L=function(x){document.body.append(((performance.now()-t)/1000).toFixed(1)+" "+x+"\\n")};navigator.serviceWorker.onmessage=function(e){L(e.data)};["loadedmetadata","canplay","playing","waiting","error","stalled","suspend"].forEach(function(n){a.addEventListener(n,function(){L(n)})});a.play().catch(function(e){L(e.name)});var n=0,k=setInterval(function(){if(++n>12)clearInterval(k);L("rs="+a.readyState+" buf="+(a.buffered.length?a.buffered.end(0).toFixed(1):0)+" t="+a.currentTime.toFixed(1)+" d="+a.duration)},1000)<\/script>',{headers:{'content-type':'text/html;charset=utf-8'}});
    var h=await (await fetch(pre+'/'+q.get('p')+'/index.html',{cache:'no-store'})).text();
    if(s==='cham')await new Promise(function(k){setTimeout(k,600)});
    if(s==='cu')h=h.replace(/<style>[\s\S]*?<\/style>/g,old);
    return new Response(h.replace('<head>','<head>'+inj(s)),{headers:{'content-type':'text/html;charset=utf-8'}});
  }
  if(u.origin!==location.origin){ if(s==='cham'&&u.hostname==='fonts.googleapis.com')await new Promise(function(k){setTimeout(k,1500)}); return fetch(e.request); }
  if(s==='hong'&&/\/(ren|enhance)\.js$/.test(u.pathname)&&!u.search)return Response.error();
  var hd={};var rg=e.request.headers.get('range');if(rg)hd.range=rg;
  var r=await fetch((u.pathname.indexOf('/thu/')===0?'':pre)+u.pathname,{method:e.request.method,headers:hd,cache:s==='cham'?'no-store':'default'});
  if(/\.(mp3|m4a)$/.test(u.pathname)&&c)c.postMessage('REQ '+rg+' -> '+r.status+' '+r.headers.get('content-range')+' '+r.headers.get('accept-ranges'));
  if(e.request.method==='HEAD')return r;
  if(s==='cu'&&/\.css$/.test(u.pathname))return new Response(old(await r.text()),{headers:{'content-type':'text/css'}});
  if(s==='cham'||s==='voi'){await new Promise(function(k){setTimeout(k,250)});if(r.body)return new Response(pace(key,r.body,150),{status:r.status,headers:r.headers})}
  return r;
})())});
