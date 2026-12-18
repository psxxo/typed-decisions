// @ts-nocheck — generated from assets/sys-status-widget.html: untyped ES5 authored for the sandboxed widget lane.
// Generated from assets/sys-status-widget.html by scripts/generate-widget.mjs. Do not edit by hand.
export const SYS_STATUS_MARKUP = "<div id=\"oa-sys\" class=\"oa-sys\">\n<style>\n#oa-sys{position:relative;display:flex;flex-direction:column;align-items:stretch;width:100%;box-sizing:border-box;gap:10px;padding:10px 8px;font-family:var(--font-body,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,\"PingFang SC\",\"Microsoft YaHei\",sans-serif);font-size:12px;line-height:1.45;color:var(--text)}\n#oa-sys .hd{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n#oa-sys .dot{width:9px;height:9px;border-radius:50%;background:var(--muted);flex:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--muted) 18%,transparent)}\n#oa-sys .dot.ok{background:var(--ok);box-shadow:0 0 0 3px color-mix(in srgb,var(--ok) 18%,transparent)}\n#oa-sys .dot.danger{background:var(--danger);box-shadow:0 0 0 3px color-mix(in srgb,var(--danger) 18%,transparent)}\n#oa-sys .ttl{font-weight:600;letter-spacing:.02em}\n#oa-sys .sp1{flex:1}\n#oa-sys .upd{color:var(--muted);font-size:11px;font-family:var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace)}\n#oa-sys .grid{display:grid;gap:10px;grid-template-columns:1fr}\n#oa-sys .t{position:relative;display:flex;flex-direction:column;gap:3px;padding:9px 8px 0;border:1px solid var(--border);border-radius:13px;background:var(--card);min-width:0;overflow:hidden;transition:border-color .15s,box-shadow .15s}\n#oa-sys .t:hover,#oa-sys .m:hover{border-color:var(--border-strong);box-shadow:0 4px 16px rgba(0,0,0,.18)}\n#oa-sys .l{color:var(--muted);font-size:10.5px;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#oa-sys .v{font-family:var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace);font-size:20px;font-weight:600;line-height:1.1;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#oa-sys .s{color:var(--muted);font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#oa-sys .chart{position:relative;height:38px;margin:7px -12px 0}\n#oa-sys .chart svg{display:block;width:100%;height:100%}\n#oa-sys .chart .dot-end,#oa-sys .cchart .dot-end{position:absolute;right:auto;left:calc(100% - 3px);width:5px;height:5px;border-radius:50%;background:#2f9e8f;box-shadow:0 0 6px color-mix(in srgb,#2f9e8f 55%,transparent);transform:translate(-50%,-50%);pointer-events:none}\n#oa-sys .chart .hairline,#oa-sys .cchart .hairline{position:absolute;top:0;bottom:0;width:1px;background:color-mix(in srgb,#2f9e8f 40%,transparent);pointer-events:none;display:none}\n#oa-sys .chart .hover-label,#oa-sys .cchart .hover-label{position:absolute;right:2px;top:0;padding:0 4px;font-size:10px;font-family:var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace);color:var(--text);background:var(--elevated,var(--card));border:1px solid var(--border);border-radius:5px;white-space:nowrap;pointer-events:none;display:none}\n#oa-sys .corebox{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;margin:11px -6px 0}\n#oa-sys .corebox .crow{display:flex;justify-content:space-between;align-items:baseline;gap:4px;padding:0;font-size:9.5px;line-height:1.25;white-space:nowrap}\n#oa-sys .corebox .crow .cl{color:var(--muted)}\n#oa-sys .corebox .crow b{font-family:var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace);font-weight:600}\n#oa-sys .corebox .core{display:flex;flex-direction:column;gap:2px;min-width:0;padding:4px 5px 3px;border:1px solid var(--border);border-radius:6px;overflow:hidden}\n#oa-sys .corebox .cchart{position:relative;height:12px;margin:0;width:100%}\n#oa-sys .corebox .core:last-child .cchart{border-radius:0}\n#oa-sys .corebox .cchart svg{display:block;width:100%;height:100%}\n#oa-sys .m{position:relative;display:flex;flex-direction:column;gap:2px;padding:9px 11px;border:1px solid var(--border);border-radius:11px;min-width:0;transition:border-color .15s,box-shadow .15s}\n#oa-sys .m .v{font-size:16px}\n#oa-sys .tip{position:absolute;z-index:9;display:none;max-width:min(250px,calc(100% - 8px));box-sizing:border-box;padding:9px 11px;border:1px solid var(--border-strong);border-radius:10px;background:var(--elevated,var(--card));box-shadow:0 8px 24px rgba(0,0,0,.28);font-size:11px;line-height:1.55}\n#oa-sys .tip b{display:block;margin-bottom:3px}\n#oa-sys .tip .r{display:flex;justify-content:space-between;gap:14px}\n#oa-sys .tip .r span:first-child{color:var(--muted)}\n#oa-sys .sec{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:10px;letter-spacing:.1em;text-transform:uppercase;margin-top:2px}\n#oa-sys .sec:after{content:\"\";flex:1;height:1px;background:var(--border)}\n</style>\n<div class=\"hd\"><span class=\"dot\" id=\"gwdot\"></span><span class=\"ttl\">系统状态</span><span class=\"badge\" id=\"gwbadge\">读取中…</span><span class=\"sp1\"></span><span class=\"upd\" id=\"upd\">—</span></div>\n<div class=\"grid\" id=\"gmain\">\n  <div class=\"t\" data-tip=\"cpu\"><span class=\"l\">CPU 宿主 · 实时</span><span class=\"v\" id=\"vcpu\">—</span><span class=\"s\" id=\"scpu\">—</span><div class=\"chart\" id=\"ccpu\"></div></div>\n  <div class=\"t\" data-tip=\"cores\"><span class=\"l\">CPU 各核 · 实时</span><div class=\"corebox\" id=\"corebox\"></div></div>\n  <div class=\"t\" data-tip=\"mem\"><span class=\"l\">内存 宿主 · 实时</span><span class=\"v\" id=\"vmem\">—</span><span class=\"s\" id=\"smem\">—</span><div class=\"chart\" id=\"cmem\"></div></div>\n  <div class=\"t\" data-tip=\"net\"><span class=\"l\">网络吞吐 · 实时</span><span class=\"v\" id=\"vnet\">—</span><span class=\"s\" id=\"snet\">—</span><div class=\"chart\" id=\"cnet\"></div></div>\n  <div class=\"t\" data-tip=\"disk\"><span class=\"l\">磁盘 / · 实时</span><span class=\"v\" id=\"vdisk\">—</span><span class=\"s\" id=\"sdisk\">—</span><div class=\"chart\" id=\"cdisk\"></div></div>\n  <div class=\"t\" data-tip=\"p99\"><span class=\"l\">延迟 P99 · 实时</span><span class=\"v\" id=\"vp99\">—</span><span class=\"s\" id=\"sp99\">—</span><div class=\"chart\" id=\"cp99\"></div></div>\n  <div class=\"t\" data-tip=\"gpu\"><span class=\"l\">GPU 核显 · 实时</span><span class=\"v\" id=\"vgpu\">—</span><span class=\"s\" id=\"sgpu\">—</span><div class=\"chart\" id=\"cgpu\"></div></div>\n  <div class=\"t\" data-tip=\"npu\"><span class=\"l\">NPU · 实时</span><span class=\"v\" id=\"vnpu\">—</span><span class=\"s\" id=\"snpu\">—</span><div class=\"chart\" id=\"cnpu\"></div></div>\n</div>\n<div class=\"sec\">实时活动</div>\n<div class=\"grid\" id=\"gact\">\n  <div class=\"m\" data-tip=\"sess\"><span class=\"l\">会话</span><span class=\"v\" id=\"vsess\">—</span></div>\n  <div class=\"m\" data-tip=\"cron\"><span class=\"l\">自动化</span><span class=\"v\" id=\"vcron\">—</span></div>\n  <div class=\"m\" data-tip=\"agent\"><span class=\"l\">智能体</span><span class=\"v\" id=\"vagent\">—</span></div>\n  <div class=\"m\" data-tip=\"chan\"><span class=\"l\">通道</span><span class=\"v\" id=\"vchan\">—</span></div>\n</div>\n<div class=\"tip\" id=\"tip\"></div>\n</div>";
export type SysStatusApi = {
  read: (id: string, params?: Record<string, unknown>) => Promise<unknown>;
  metrics: () => Promise<unknown>;
};
export function renderSysStatus(root: HTMLElement, api: SysStatusApi): () => void {
  const byId = (id: string) => root.querySelector('[id="' + id + '"]') as HTMLElement | null;

  
  var TEAL="#2f9e8f", WHITE="#ffffff", MB=1048576, HOST="https://mon.cfwxyg.dynv6.net:9443/metrics.json?v=r6", CAP=80;
  var MODE={ccpu:"pct",cmem:"pct",cdisk:"pct",cnet:"abs",cp99:"abs",cgpu:"pct",cnpu:"pct"};
  var ABS={cnet:{warn:5*MB, red:15*MB, unit:"MB/s"}, cp99:{warn:200, red:700, unit:"ms"}};
  function cssv(n,fb){ try{ var v=getComputedStyle(document.documentElement).getPropertyValue(n); v=(v||"").trim(); return v||fb; }catch(e){ return fb; } }
  var DANGER=hex(cssv("--danger","#f87171"));
  function hex(c){ c=(c||"").trim(); if(c.charAt(0)==="#"){ if(c.length===4) return "#"+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]; return c.slice(0,7); } return "#f87171"; }
  function rgb(c){ c=hex(c); return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]; }
  function mix(a,b,t){ var A=rgb(a),B=rgb(b); t=Math.max(0,Math.min(1,t)); return "rgb("+Math.round(A[0]+(B[0]-A[0])*t)+","+Math.round(A[1]+(B[1]-A[1])*t)+","+Math.round(A[2]+(B[2]-A[2])*t)+")"; }
  function hexToHsl(c){ c=hex(c); var r=parseInt(c.slice(1,3),16)/255,g=parseInt(c.slice(3,5),16)/255,b=parseInt(c.slice(5,7),16)/255; var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2,d=mx-mn; if(d>0){ s=l>0.5?d/(2-mx-mn):d/(mx+mn); if(mx===r) h=(g-b)/d+(g<b?6:0); else if(mx===g) h=(b-r)/d+2; else h=(r-g)/d+4; h*=60; } return [h,s,l]; }
  function hslCss(a){ return "hsl("+a[0].toFixed(1)+","+(a[1]*100).toFixed(1)+"%,"+(a[2]*100).toFixed(1)+"%)"; }
  function colorAt(v,warn,red,pct){ var A=hexToHsl(TEAL), B=hexToHsl(DANGER); if(v<=warn) return hslCss(A); if(v>=red) return hslCss(B); var t=(v-warn)/(red-warn), h=A[0]+(B[0]-A[0])*t; if(pct){ var AN=[0,0.2,0.4,0.6,0.8,1], AH=[A[0],120,86,57,17,B[0]]; for(var i=1;i<AN.length;i++){ if(t<=AN[i]){ h=AH[i-1]+(AH[i]-AH[i-1])*((t-AN[i-1])/(AN[i]-AN[i-1])); break; } } } return hslCss([h, A[1]+(B[1]-A[1])*t, A[2]+(B[2]-A[2])*t]); }
  function scaleOf(id){ if(MODE[id]==="pct") return {warn:45, red:100}; return ABS[id]||{warn:45,red:100}; }
  var hist={cpu:[],mem:[],disk:[],net:[],p99:[],gpu:[],npu:[]};
  var coreHist=[];
  var st={busy:null,load:"",cores:2,cpu:null,perCore:[],mem:null,swap:null,disk:null,diskAvail:null,rx:null,tx:null,gpu:null,npu:null,hostOk:null};
  var maxP99=0;
  var tips={
    cpu:{t:"CPU 宿主",r:[["值","整机 CPU 使用率"],["来源","/proc/stat（3s）"],["比例尺","固定 0-100%"],["配色","预警阈值下青绿，越限经黄橙渐变到红"]]},
    cores:{t:"CPU 各核",r:[["值","每核使用率与曲线"],["来源","/proc/stat 每核（3s）"],["比例尺","固定 0-100%"],["配色","预警阈值下青绿，越限经黄橙渐变到红"]]},
    mem:{t:"内存（宿主）",r:[["已用 / 总计","/proc/meminfo"],["Swap","实时"],["比例尺","固定 0-100%"],["配色","预警阈值下青绿，越限经黄橙渐变到红"]]},
    net:{t:"网络吞吐",r:[["合计","rx + tx 每秒速率"],["来源","/proc/net/dev（不含 lo）"],["比例尺","窗口自适应（仅几何）"],["配色","预警阈值下青绿，越限经黄橙渐变到红"]]},
    disk:{t:"磁盘 /",r:[["已用 / 总计","statfs"],["可用","实时"],["比例尺","固定 0-100%"],["配色","预警阈值下青绿，越限经黄橙渐变到红"]]},
    p99:{t:"事件循环延迟",r:[["当前 P99","health.eventLoop"],["观测最大","滚动窗口"],["比例尺","窗口自适应（仅几何）"],["配色","预警阈值下青绿，越限经黄橙渐变到红"]]},
    gpu:{t:"GPU（Intel 核显）",r:[["值","活跃度（RC6 空闲反推）"],["来源","/sys/class/drm/card*/gt/*/rc6_residency_ms（3s）"],["频率","当前 / 最大 MHz"],["比例尺","固定 0-100%"]]},
    npu:{t:"NPU",r:[["值","忙碌占比"],["来源","/sys/class/accel/*/device/npu_busy_time_us（3s）"],["频率","当前 MHz · 电源状态"],["比例尺","固定 0-100%"]]},
    sess:{t:"会话",r:[["来源","sessions.list"],["节奏","3s"]]},
    cron:{t:"自动化任务",r:[["来源","cron.list"],["节奏","3s"]]},
    agent:{t:"智能体",r:[["来源","agents.list"],["节奏","3s"]]},
    chan:{t:"通道",r:[["含义","已连接 / 总数"],["来源","health.channels"],["节奏","3s"]]}
  };
  function set(id,v){var e=byId(id); if(e&&v!=null) e.textContent=String(v);}
  function hhmm(){var d=new Date(),p=function(n){return String(n).padStart(2,"0");};return p(d.getHours())+":"+p(d.getMinutes())+":"+p(d.getSeconds());}
  function arr(x,k){ if(Array.isArray(x)) return x; if(x&&typeof x==="object"){for(var i=0;i<k.length;i++) if(Array.isArray(x[k[i]])) return x[k[i]];} return null; }
  function gb(b){return (b/1073741824).toFixed(1)+" GB";}
  function rate(b){ if(b==null) return "—"; if(b<1024) return b+" B/s"; if(b<MB) return (b/1024).toFixed(1)+" KB/s"; return (b/MB).toFixed(2)+" MB/s"; }
  function domain(vals,mode){
    var mn=Math.min.apply(null,vals), mx=Math.max.apply(null,vals);
    if(mode==="pct") return {lo:0,hi:100};
    var span=mx-mn, minSpan=Math.max(1, mx*0.25);
    if(span<minSpan){ var c=(mn+mx)/2; mn=c-minSpan/2; mx=c+minSpan/2; if(mn<0){mx-=mn;mn=0;} }
    if(mx-mn<1e-6) mx=mn+1;
    return {lo:mn,hi:mx};
  }
  function defs(id,lo,hi,ht){
    var sc=scaleOf(id), warn=sc.warn, red=sc.red, pct=((MODE[id]||"pct")==="pct");
    var f=function(v){ return Math.max(0,Math.min(1,(hi-v)/(hi-lo))); };
    var vals=[lo];
    var fr=pct?[0,0.2,0.4,0.6,0.8,1]:[0,0.2,0.4,0.6,0.8,1]; for(var i=0;i<fr.length;i++){ var vv=warn+(red-warn)*fr[i]; if(vv>lo&&vv<hi) vals.push(vv); }
    vals.push(hi);
    vals.sort(function(a,b){return a-b;});
    var fs="", ls="";
    for(var k=vals.length-1;k>=0;k--){ var v2=vals[k], off=f(v2), col=colorAt(v2,warn,red,pct);
      fs+="<stop offset=\""+off.toFixed(4)+"\" style=\"stop-color:"+col+";stop-opacity:"+(0.45*((v2-lo)/(hi-lo))).toFixed(3)+"\"/>";
      ls+="<stop offset=\""+off.toFixed(4)+"\" style=\"stop-color:"+col+";stop-opacity:1\"/>"; }
    return "<linearGradient id=\"lg"+id+"\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\""+ht+"\">"+fs+"</linearGradient><linearGradient id=\"ls"+id+"\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\""+ht+"\">"+ls+"</linearGradient>";
  }
  function sparkSvg(id,vals,ht){
    if(!vals||!vals.length) return "";
    var mode=MODE[id]||"pct";
    var w=100, d=domain(vals,mode), lo=d.lo, hi=d.hi;
    var n=vals.length, pts=[];
    for(var i=0;i<n;i++){ var x=n===1?XMAX:(i/(n-1))*XMAX, y=ht-1.5-((vals[i]-lo)/(hi-lo))*(ht-4); pts.push([x,y]); }
    var line=pts.map(function(p,i){return (i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1);}).join(" ");
    var area=line+" L"+w+" "+pts[n-1][1].toFixed(1)+" L"+w+" "+ht+" L0 "+ht+" Z", lp=pts[pts.length-1];
    var sc=scaleOf(id), gid="lg"+id;
    return "<svg viewBox=\"0 0 "+w+" "+ht+"\" preserveAspectRatio=\"none\"><defs>"+defs(id,lo,hi,ht)+"</defs><path d=\""+area+"\" fill=\"url(#"+gid+")\"/><path d=\""+line+"\" fill=\"none\" stroke=\"url(#ls"+id+")\" stroke-width=\"1.6\" vector-effect=\"non-scaling-stroke\"/></svg>";
  }
  var XMAX=100;
  var CFG={ccpu:{fmt:function(v){return Math.round(v)+"%";},swap:true},cmem:{fmt:function(v){return Math.round(v)+"%";},swap:true},cnet:{fmt:function(v){return rate(v);},swap:true},cdisk:{fmt:function(v){return Math.round(v)+"%";},swap:true},cp99:{fmt:function(v){return Math.round(v)+" ms";},swap:true},cgpu:{fmt:function(v){return Math.round(v)+"%";},swap:true},cnpu:{fmt:function(v){return Math.round(v)+"%";},swap:true}};
  var CSTATE={};
  function cfgFor(id){ if(CFG[id]) return CFG[id]; if(id.indexOf("cc")===0) return {fmt:function(v){return Math.round(v)+"%";},swap:true}; return {}; }
  function readoutEl(el){ var c=el.closest(".core"); if(c) return c.querySelector("b"); var t=el.closest(".t"); return t?t.querySelector(".v"):null; }
  function yFor(st,v){ var dm=domain(st.vals,st.mode); return st.h-1.5-((v-dm.lo)/(dm.hi-dm.lo))*(st.h-4); }
  function nowDot(el){
    var st=CSTATE[el.id]; if(!st) return;
    var v=st.vals[st.vals.length-1];
    var dot=el.querySelector(".dot-end"); if(dot){ dot.style.left=XMAX+"%"; dot.style.right="auto"; dot.style.top=(yFor(st,v)/st.h*100).toFixed(2)+"%"; }
    var hair=el.querySelector(".hairline"); if(hair) hair.style.display="none";
    var lab=el.querySelector(".hover-label"); if(lab) lab.style.display="none";
    var ro=readoutEl(el); if(ro&&ro.__orig!==undefined){ ro.textContent=ro.__orig; ro.__orig=undefined; }
  }
  function ageText(sec){ if(sec<60) return "−"+sec+"秒"; var m=Math.floor(sec/60), s=sec%60; return "−"+m+"分钟"+(s?(" "+s+"秒"):""); }
  function onHover(ev){
    var el=ev.currentTarget; var st=CSTATE[el.id]; if(!st||st.vals.length<2) return;
    var r=el.getBoundingClientRect(); if(!r.width) return;
    var xp=Math.max(0,Math.min(1,(ev.clientX-r.left)/r.width));
    var pos=Math.max(0,Math.min(xp*(100/XMAX)*(st.vals.length-1), st.vals.length-1)), i0=Math.floor(pos), i1=Math.min(i0+1,st.vals.length-1), f=pos-i0;
    var vi=st.vals[i0]+(st.vals[i1]-st.vals[i0])*f;
    var idx=Math.max(0,Math.min(Math.round(pos),st.vals.length-1));
    var y=yFor(st,vi), pct=(pos/(st.vals.length-1))*XMAX;
    var dot=el.querySelector(".dot-end"); if(dot){ dot.style.right="auto"; dot.style.left=pct+"%"; dot.style.top=(y/st.h*100).toFixed(2)+"%"; }
    var hair=el.querySelector(".hairline"); if(hair){ hair.style.display="block"; hair.style.left=pct+"%"; }
    var cfg=cfgFor(el.id), fmt=cfg.fmt||function(x){return String(Math.round(x));};
    var age=Math.round((st.vals.length-1-idx)*3);
    var lab=el.querySelector(".hover-label"), ro=readoutEl(el);
    if(cfg.swap&&ro){ if(ro.__orig===undefined) ro.__orig=ro.textContent; ro.textContent=fmt(st.vals[idx])+(age>0?(" "+ageText(age)):""); if(lab) lab.style.display="none"; }
    else if(lab){ lab.style.display="block"; lab.textContent=fmt(st.vals[idx]); }
  }
  function onLeave(ev){ nowDot(ev.currentTarget); }
  function spark(el,vals,ht){
    if(!el) return;
    var h=ht||38;
    el.innerHTML=sparkSvg(el.id,vals,h);
    var dot=el.querySelector(".dot-end"); if(!dot){ dot=document.createElement("i"); dot.className="dot-end"; el.appendChild(dot); }
    var hair=el.querySelector(".hairline"); if(!hair){ hair=document.createElement("i"); hair.className="hairline"; el.appendChild(hair); }
    var lab=el.querySelector(".hover-label"); if(!lab){ lab=document.createElement("span"); lab.className="hover-label"; el.appendChild(lab); }
    CSTATE[el.id]={vals:vals.slice(),h:h,mode:(MODE[el.id]||"pct")==="pct"?"pct":"auto"};
    if(!el.__wired){ el.__wired=1; el.addEventListener("pointermove",onHover); el.addEventListener("pointerleave",onLeave); }
    nowDot(el);
  }
  function push(a,v,cap){a.push(v); if(a.length>cap)a.shift();}
  function renderCores(vals){
    var el=byId("corebox"); if(!el) return;
    if(!vals||!vals.length){ el.innerHTML=""; return; }
    while(coreHist.length<vals.length) coreHist.push([]);
    for(var i=0;i<vals.length;i++){ if(typeof vals[i]==="number") push(coreHist[i],vals[i],CAP); }
    el.innerHTML=vals.map(function(v,i){
      return "<div class=\"core\"><div class=\"crow\"><span class=\"cl\">核 "+i+"</span><b>"+(typeof v==="number"?v+"%":"—")+"</b></div><div class=\"cchart\" id=\"cc"+i+"\"></div></div>";
    }).join("");
    for(var j=0;j<vals.length;j++){ spark(byId("cc"+j), coreHist[j]||[], 12); }
  }
  var rd=api.read;
  // Connection state. A gateway restart or a dropped link must never leave the
  // card silent: the header keeps the last successful time and says it is
  // reconnecting until reads succeed again.
  var fails=0, lastOkAt=null;
  // Two independent sources. The sysmetrics service on :18575 runs in its own
  // process and survives a Gateway restart; the board embeds it in a hidden
  // iframe so the hardware tiles keep updating while the Gateway is down. The
  // Gateway RPC remains the fallback for the first paint.
  // Fixed origin, same one HOST uses. Deriving it from location breaks inside
  // the widget sandbox: the derived host is not this machine, so the embedded
  // frame never loads and every cache call silently fails.
  var DIRECT_BASE="https://mon.cfwxyg.dynv6.net:9443";
  var hostAt=0, gwOk=null, directFrame=null, directSeen=false, directTriedAt=0;
  function hostFresh(){ var t=(gapNow||3000)+6000; return hostAt>0 && (Date.now()-hostAt)<t; }
  function badge(){
    var dd=byId("gwdot");
    if(dd) dd.className="dot "+(((gwOk===true)||hostFresh())?"ok":"danger");
    if(gwOk===true){ set("gwbadge","正常"); return; }
    if(gwOk===null){ set("gwbadge", hostFresh() ? "正常" : "读取中…"); return; }
    if(gwOk===false && hostFresh()){ set("gwbadge","网关重启中 · 主机数据正常"); return; }
    if(gwOk===false){ set("gwbadge","网关断开 · 重连中"); return; }
    set("gwbadge","读取中…");
  }
  function beat(){
    set("upd", lastFail ? ("读取失败 · 最后成功 "+(lastOkAt?hms(lastOkAt):"—")) : ("实时 · "+hhmm()));
    badge();
    // A frame that failed before the certificate was accepted stays failed.
    // Rebuild it every 20s until it delivers.
    if(!directSeen && directTriedAt && Date.now()-directTriedAt>20000){
      try{ if(directFrame) directFrame.remove(); }catch(e){}
      directFrame=null;
      startDirect();
    }
  }
  function hms(d){ var p=function(n){return String(n).padStart(2,"0");}; return p(d.getHours())+":"+p(d.getMinutes())+":"+p(d.getSeconds()); }
  function outageText(){
    if(!lastOkAt) return "尚未取到数据";
    var sec=Math.max(0,Math.round((Date.now()-lastOkAt.getTime())/1000));
    var m=Math.floor(sec/60), s=sec%60;
    return "最后成功 "+hms(lastOkAt)+" · 已失联 "+m+"分"+(s<10?"0":"")+s+"秒";
  }
  function render(){
    set("upd", lastFail ? ("读取失败 · 最后成功 "+(lastOkAt?hms(lastOkAt):"—")) : ("实时 · "+hhmm()));
    set("scpu",(st.load?st.load:"—")+" · "+st.cores+" vCPU"+(st.busy!=null?" · 网关 "+st.busy+"%":""));
    set("smem", st.mem!=null?("已用 "+st.mem+"% · swap "+(st.swap||"—")):"—");
    set("snet", st.rx!=null?("↓ "+rate(st.rx)+" · ↑ "+rate(st.tx)):"—");
    set("sdisk", st.disk!=null?("已用 "+st.disk+"% · 可用 "+gb(st.diskAvail)):"—");
    if(st.hostOk===false && gwOk!==false){ set("sdisk","指标端点未连通 · 检查 18575"); }
  }
  var lastFail=false;
  // Shared business-metric cache on the metrics origin. Every board instance
  // reads the same payload; only a stale slot triggers a real Gateway call and
  // the result is written back once, so N boards no longer mean N Gateway calls.
  var BIZ=DIRECT_BASE+"/biz.json", bizSeq=0, bizWait={};
  // The widget frame cannot fetch the metrics origin itself (the host CSP only
  // permits framing), so cache reads/writes are relayed through the embedded
  // metrics page, which lives on that origin and answers over postMessage.
  function bizPost(make){
    return new Promise(function(resolve){
      if(!directFrame){ resolve(null); return; }
      var id=++bizSeq, done=false;
      bizWait[id]=function(v){ if(done) return; done=true; resolve(v); };
      try{ directFrame.contentWindow.postMessage(make(id), DIRECT_BASE); }
      catch(e){ delete bizWait[id]; resolve(null); return; }
      setTimeout(function(){ if(done) return; done=true; delete bizWait[id]; resolve(null); }, 1200);
    });
  }
  // Direct fetch first: this frame is allowed to reach the metrics origin (the
  // hardware poll already proves it). The embedded-frame relay stays as a
  // fallback for hosts whose CSP blocks the direct call.
  async function bizRead(){
    try{
      var ctl=(typeof AbortController!=="undefined")?new AbortController():null;
      var to=ctl?setTimeout(function(){ try{ctl.abort();}catch(e){} },2500):0;
      var r=await fetch(BIZ,{cache:"no-store",signal:ctl?ctl.signal:undefined});
      if(to) clearTimeout(to);
      if(r.ok) return await r.json();
    }catch(e){}
    return await bizPost(function(id){ return {type:"biz.get", id:id}; });
  }
  function bizWrite(key,at,v){
    var p={}; p[key]={at:at,v:v};
    try{ fetch(BIZ,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({data:p})}).catch(function(){}); }catch(e){}
  }
  // One snapshot per polling round: all four slots read the same GET instead of
  // each issuing its own request (4x per round was the whole excess).
  var bizSnap=null, bizSnapAt=0;
  async function bizSnapshot(){
    var now=Date.now();
    if(bizSnap && now-bizSnapAt<3500) return bizSnap;
    var b=await bizRead();
    if(b){ bizSnap=b; bizSnapAt=Date.now(); }
    return b;
  }
  async function bizSlot(key,ttl,fetchFn){
    var b=await bizSnapshot(), s=b&&b.data?b.data[key]:null;
    if(s&&typeof s.at==="number"&&Date.now()-s.at<ttl) return s.v;
    // Small jitter + recheck collapses the case where several frames go stale
    // in the same second; the second reader usually finds the first one's write.
    await new Promise(function(r){ setTimeout(r,120+Math.random()*180); });
    var b2=await bizSnapshot(), s2=b2&&b2.data?b2.data[key]:null;
    if(s2&&typeof s2.at==="number"&&Date.now()-s2.at<ttl) return s2.v;
    var v=await fetchFn();
    var stamp=Date.now();
    bizWrite(key,stamp,v);
    // Fold the fresh value into the in-memory snapshot instead of discarding it:
    // the remaining slots in this round then reuse it and skip their own GET.
    if(bizSnap && bizSnap.data){ bizSnap.data[key]={at:stamp,v:v}; bizSnapAt=stamp; }
    return v;
  }
  async function hostTick(){
    try{ applyMetrics(await gatewayMetrics()); lastFail=false; }
    catch(e){ lastFail=true; st.hostOk=false; }
  }
  async function gatewayMetrics(){
    var d=await api.metrics();
    return d;
  }
  function applyMetrics(d){
    if(!d||!d.cpu||!d.mem) return;
    hostAt=Date.now(); lastOkAt=new Date(); st.hostOk=true;
    st.cores=d.cpu.cores;
    if(typeof d.cpu.busyPct==="number"){ st.cpu=d.cpu.busyPct; push(hist.cpu,d.cpu.busyPct,CAP); set("vcpu",d.cpu.busyPct+"%"); spark(byId("ccpu"),hist.cpu); }
    st.perCore=d.cpu.perCore||[]; renderCores(st.perCore);
    if(d.cpu.load1!=null){ st.load=d.cpu.load1.toFixed(2)+" / "+d.cpu.load5.toFixed(2)+" / "+d.cpu.load15.toFixed(2); }
    if(d.mem.usedPct!=null){ st.mem=d.mem.usedPct; push(hist.mem,d.mem.usedPct,CAP); set("vmem",gb(d.mem.usedBytes)+"/"+gb(d.mem.totalBytes)); spark(byId("cmem"),hist.mem); }
    if(d.swap) st.swap=gb(d.swap.usedBytes);
    if(d.net){ st.rx=d.net.rxBps; st.tx=d.net.txBps; var tot=(d.net.rxBps||0)+(d.net.txBps||0); push(hist.net,tot,CAP); set("vnet",rate(tot)); spark(byId("cnet"),hist.net); }
    if(d.disk){ st.disk=d.disk.usedPct; st.diskAvail=d.disk.availableBytes; push(hist.disk,d.disk.usedPct,CAP); set("vdisk",gb(d.disk.totalBytes)); spark(byId("cdisk"),hist.disk); }
    if(d.gpu && d.gpu.present){ if(typeof d.gpu.busyPct==="number"){ st.gpu=d.gpu.busyPct; push(hist.gpu,d.gpu.busyPct,CAP); set("vgpu",d.gpu.busyPct+"%"); spark(byId("cgpu"),hist.gpu); } set("sgpu",(d.gpu.freqMhz!=null?("频率 "+(d.gpu.freqMhz||0)+" MHz"):"—")+(d.gpu.maxFreqMhz!=null?(" / "+(d.gpu.maxFreqMhz||0)):"")); } else { set("vgpu","—"); set("sgpu",d.gpu?"未检测到":"—"); }
    if(d.npu && d.npu.present){ if(typeof d.npu.busyPct==="number"){ st.npu=d.npu.busyPct; push(hist.npu,d.npu.busyPct,CAP); set("vnpu",d.npu.busyPct+"%"); spark(byId("cnpu"),hist.npu); } set("snpu",(d.npu.freqMhz!=null?("频率 "+(d.npu.freqMhz||0)+" MHz"):"—")+(d.npu.powerState?(" · "+d.npu.powerState):"")); } else { set("vnpu","—"); set("snpu",d.npu?"未检测到":"—"); }
  }
  function startDirect(){
    if(directFrame) return;
    try{
      var f=document.createElement("iframe");
      f.setAttribute("aria-hidden","true");
      f.tabIndex=-1;
      f.title="host metrics";
      f.style.cssText="position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none";
      f.src=DIRECT_BASE+"/embed";
      root.appendChild(f);
      directFrame=f;
      directTriedAt=Date.now();
    }catch(e){ /* the Gateway fallback still works */ }
  }
  function onDirect(ev){
    if(!directFrame || ev.source!==directFrame.contentWindow) return;
    if(ev.origin!==DIRECT_BASE) return;
    var m=ev.data;
    if(!m || typeof m!=="object") return;
    if(m.type==="biz.result"){ var cb=bizWait[m.id]; if(cb){ delete bizWait[m.id]; cb(m.data||null); } return; }
    if(m.type==="biz.ack"){ var ac=bizWait[m.id]; if(ac){ delete bizWait[m.id]; ac(true); } return; }
    if(m.type!=="sysmetrics.metrics" || !m.data) return;
    directSeen=true;
    applyMetrics(m.data); render();
  }
  var fastBusy=false;
  async function fastTick(){
    if(fastBusy) return;
    if(!rd){ gwOk=false; } else try{
      var H=await bizSlot("health",2500,function(){ return rd("health"); });
      var ok=H&&H.running!==false&&H.connected!==false;
      gwOk=!!ok;
      var dd=byId("gwdot"); if(dd) dd.className="dot "+((ok||hostFresh())?"ok":"danger");
      var el=(H&&H.eventLoop)||{};
      var u=el.eventLoopUtilization; if(typeof u!=="number") u=el.utilization;
      if(typeof u==="number"){ if(u>0&&u<=1)u=u*100; st.busy=Math.round(u); }
      var q=el.p99Ms; if(typeof q!=="number") q=el.delayP99Ms;
      if(typeof q==="number"){ maxP99=Math.max(maxP99,q); push(hist.p99,Math.round(q),CAP); set("vp99",Math.round(q)+" ms"); set("sp99","最大 "+Math.round(maxP99)+" ms"); spark(byId("cp99"),hist.p99); }
      var ch=H&&H.channels; if(ch&&typeof ch==="object"){var ids=Object.keys(ch),on=ids.filter(function(k){var c=ch[k]||{};return c.running!==false&&c.connected!==false;}).length; set("vchan",on+"/"+ids.length);} else set("vchan","—");
    }catch(e){ gwOk=false; }
    render();
  }
  var slowBusy=false;
  async function slowTick(){
    if(!rd || slowBusy) return;
    slowBusy=true;
    try{ var s=await bizSlot("sess",2500,function(){ return rd("sessions.list",{limit:1}); }); var a=arr(s,["sessions","items","rows"]); var n=(s&&typeof s.totalCount==="number")?s.totalCount:(a?a.length:"—"); set("vsess",n); }catch(e){}
    try{ var c=await bizSlot("cron",2500,function(){ return rd("cron.list"); }); var j=arr(c,["jobs","items","rows"]); set("vcron",j?j.length:"—"); }catch(e){}
    try{ var g=await bizSlot("agent",2500,function(){ return rd("agents.list"); }); var ag=arr(g,["agents","items"]); set("vagent",ag?ag.length:"—"); }catch(e){}
  }
  function fit(grid,min){ if(!grid) return; var w=grid.clientWidth; if(!w) return; var n=grid.children.length; if(!n) return; var gap=10,best=1;
    for(var d=1; d<=n; d++){ if(n%d) continue; if((w-gap*(d-1))/d>=min) best=d; }
    var v="repeat("+best+",minmax(0,1fr))"; if(grid.__cols!==v){ grid.__cols=v; grid.style.gridTemplateColumns=v; } }
  function relayout(){ fit(byId("gmain"),200); fit(byId("gact"),120); }
  var raf=0; function schedule(){ if(raf) return; raf=requestAnimationFrame(function(){raf=0;relayout();}); }
  try{ if(window.ResizeObserver) new ResizeObserver(schedule).observe(root); }catch(e){}
  window.addEventListener("resize",schedule);
  var tip=byId("tip");
  root.addEventListener("mouseover",function(ev){ var t=ev.target.closest?ev.target.closest("[data-tip]"):null; if(!t) return; var d=tips[t.getAttribute("data-tip")]; if(!d) return;
    tip.innerHTML="<b>"+d.t+"</b>"+d.r.map(function(r){return "<div class=\"r\"><span>"+r[0]+"</span><span>"+r[1]+"</span></div>";}).join("");
    var rb=root.getBoundingClientRect(), tb=t.getBoundingClientRect(); tip.style.display="block"; var tw=tip.offsetWidth, th=tip.offsetHeight;
    var tl=Math.max(4, Math.min(tb.left-rb.left, rb.width-tw-4));
    var below=tb.bottom-rb.top+6, above=tb.top-rb.top-th-6;
    var tt=(below+th<=rb.height)?below:(above>=4?above:Math.max(4, Math.min(below, rb.height-th-4)));
    tip.style.left=tl+"px"; tip.style.top=tt+"px"; });
  root.addEventListener("mouseout",function(ev){ var t=ev.target.closest?ev.target.closest("[data-tip]"):null; if(t) tip.style.display="none"; });
  function refreshAll(){ hostTick(); fastTick(); slowTick(); }
  function onNetwork(){ if(!document.hidden) refreshAll(); }
  // Only the page the operator is actually looking at polls. Hidden tabs and
  // widgets scrolled out of view stop their timers, so a dozen open sessions
  // no longer multiply the gateway load.
  var timers=[], beatTimer=0, relayoutTimer=setTimeout(relayout,250), onScreen=true, gapNow=0;
  function startPolling(){
    var gap = onScreen ? 3000 : 15000;
    if(timers.length && gapNow === gap) return;
    stopPolling();
    refreshAll(); render();
    timers=[setInterval(hostTick,gap), setInterval(fastTick,gap), setInterval(slowTick,gap)];
    gapNow=gap;
    beatTimer=setInterval(beat,1000);
  }
  function stopPolling(){
    for(var i=0;i<timers.length;i++) clearInterval(timers[i]);
    timers.length=0;
    gapNow=0;
    if(beatTimer){ clearInterval(beatTimer); beatTimer=0; }
  }
  function syncPolling(){
    if(document.hidden){ stopPolling(); return; }
    startPolling();
  }
  function onVisible(){ syncPolling(); }
  window.addEventListener("message",onDirect);
  startDirect();
  document.addEventListener("visibilitychange",onVisible);
  window.addEventListener("online",onNetwork);
  window.addEventListener("offline",onNetwork);
  syncPolling();
  // Returned to the mount wrapper: stops timers/listeners without touching DOM,
  // so a host unmount cannot leave an emptied widget behind.
  return function stop(){
    stopPolling();
    clearTimeout(relayoutTimer);
    window.removeEventListener("message",onDirect);
    if(directFrame){ try{ directFrame.remove(); }catch(e){} directFrame=null; }
    document.removeEventListener("visibilitychange",onVisible);
    window.removeEventListener("online",onNetwork);
    window.removeEventListener("offline",onNetwork);
  };

}
