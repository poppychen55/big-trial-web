const state={nodes:[],edges:[],discovered:new Set(),inventory:new Set(),active:null,avatar:{x:18,y:29},toastTimer:null};
const $=s=>document.querySelector(s);
const world=$("#world"), avatar=$("#avatar"), modal=$("#modal");
async function init(){
  try{
    const [n,e]=await Promise.all([fetch("./data/nodes.json").then(r=>{if(!r.ok)throw Error("nodes");return r.json()}),fetch("./data/edges.json").then(r=>{if(!r.ok)throw Error("edges");return r.json()})]);
    state.nodes=n;state.edges=e;
    const saved=localStorage.getItem("soybean-odyssey-save-v1");
    if(saved){const s=JSON.parse(saved);state.discovered=new Set(s.discovered||[]);state.inventory=new Set(s.inventory||[]);state.avatar=s.avatar||state.avatar}
    render();bind();moveAvatar(state.avatar.x,state.avatar.y,false);
    if(!state.discovered.size) toast("旅程开始啦！点击田野，发现第一条线索。");
  }catch(err){document.body.innerHTML='<div style="padding:40px;font-family:sans-serif">数据加载失败。请通过 GitHub Pages 或本地 HTTP 服务器访问，不要直接双击 index.html。</div>';console.error(err)}
}
function isUnlocked(node){if(node.id==="field")return true;return state.edges.some(e=>e.to===node.id&&state.discovered.has(e.from))}
function render(){
  $("#hotspots").innerHTML=state.nodes.map(n=>`<button class="hotspot ${state.discovered.has(n.id)?"discovered":""} ${isUnlocked(n)?"":"locked"}" data-id="${n.id}" style="left:${n.x}%;top:${n.y}%"><span class="spot-icon">${n.emoji}</span><span class="spot-name">${n.name}</span></button>`).join("");
  $("#miniStops").innerHTML=state.nodes.map((n,i)=>`<span class="mini-stop ${state.discovered.has(n.id)?"done":""}" style="left:${n.x}%;top:${miniY(n.y)}%" title="${n.name}">${state.discovered.has(n.id)?"✓":"·"}</span>`).join("");
  $("#footprintList").innerHTML=state.nodes.map(n=>`<div class="footprint-row ${state.discovered.has(n.id)?"done":""}"><span class="row-dot">${state.discovered.has(n.id)?"✓":"·"}</span><b>${n.name}</b><small>${state.discovered.has(n.id)?"已发现":"未探索"}</small></div>`).join("");
  const count=state.discovered.size,pct=Math.round(count/state.nodes.length*100);
  $("#progressNum").textContent=pct+"%";$("#progressRing").style.background=`conic-gradient(#729765 ${pct*3.6}deg,#e9eddf 0deg)`;
  $("#progressLabel").textContent=count===0?"旅程刚刚开始":count===state.nodes.length?"你已走遍黄豆世界！":`已经发现 ${count} 个地点`;
  $("#progressText").textContent=count===state.nodes.length?"所有足迹都已点亮，做得好！":"继续探索，点亮地图上的足迹。";
  $("#bagCount").textContent=state.inventory.size+" / "+state.nodes.length;
  $("#inventory").innerHTML=state.nodes.filter(n=>state.inventory.has(n.id)).map(n=>`<div class="inventory-item" title="${n.collectible}"><span>${n.itemEmoji}</span><small>${n.collectible}</small></div>`).join("")||'<div class="empty-bag">🎒<span>探索后收集的物件<br>会放在这里</span></div>';
  $("#questCount").textContent=count+"/"+state.nodes.length;$("#questBar").style.width=pct+"%";
  $("#questTitle").textContent=count===0?"第一粒种子：认识大豆的来处":count===state.nodes.length?"主线完成：走遍黄豆世界":"继续旅程：寻找下一处线索";
  $("#questDesc").textContent=count===0?"前往金色田野，找到第一条历史线索。":count===state.nodes.length?"所有地点都已探索，打开足迹回顾你的旅程。":"点击地图上亮起的地点，收集新的知识与物件。";
  const badges=[{ok:state.discovered.has("field"),icon:"🌱",name:"初见田野"},{ok:count>=4,icon:"🧭",name:"四处探访"},{ok:count>=6,icon:"📚",name:"知识收藏家"}];
  $("#badges").innerHTML=badges.map(b=>`<div class="badge ${b.ok?"unlocked":"locked"}"><span>${b.icon}</span><small>${b.name}</small></div>`).join("");
  $("#level").textContent="Lv."+Math.max(1,Math.floor(count/2)+1);
  $("#hotspots").querySelectorAll(".hotspot").forEach(b=>b.addEventListener("click",()=>visit(b.dataset.id)));
  save();
}
function miniY(y){return Math.max(13,Math.min(87,15+(y-15)*.72))}
function visit(id){
  const n=state.nodes.find(x=>x.id===id);if(!n)return;
  if(!isUnlocked(n)){toast("先完成前面的探索，新的地点就会开放！");return}
  state.active=id;moveAvatar(n.x,n.y,true);
  const fresh=!state.discovered.has(id);state.discovered.add(id);state.inventory.add(id);
  $("#modalCover").firstChild.textContent=n.emoji;$("#modalRegion").textContent=n.region;
  $("#modalTitle").textContent=n.name;$("#modalSummary").textContent=n.summary;$("#modalStory").textContent=n.story;$("#modalFact").textContent=n.fact;
  $("#modalSources").innerHTML=n.sources.map(s=>`<a href="${s.url}" target="_blank" rel="noopener noreferrer">↗ ${s.label}</a>`).join("");
  $("#rewardRow").innerHTML=`<b>${n.itemEmoji}</b><span>${fresh?"新物件已收入背包：":"你再次查看了："}<strong>${n.collectible}</strong></span>`;
  $("#continueBtn").textContent=fresh?"收下发现，继续旅行 →":"返回地图，继续探索 →";
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");
  render();
  if(fresh)toast("发现新地点！"+n.collectible+" 已收入背包。");
}
function moveAvatar(x,y,bounce=true){state.avatar={x,y};avatar.style.left=x+"%";avatar.style.top=y+"%";if(bounce){avatar.classList.remove("bounce");void avatar.offsetWidth;avatar.classList.add("bounce")}save()}
function bind(){
  $("#closeModal").onclick=closeModal;$("#continueBtn").onclick=closeModal;
  modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
  $("#resetBtn").onclick=()=>{if(confirm("确定清空本机的探索进度，重新开始吗？")){state.discovered.clear();state.inventory.clear();state.avatar={x:18,y:29};moveAvatar(18,29,false);render();toast("旅程已重置。")}};
  $("#mapHelp").onclick=()=>toast("点击亮起的地点探索；也可用方向键或 WASD 移动小黄豆。地点需要沿路线逐步解锁。");
  document.addEventListener("keydown",e=>{
    if(modal.classList.contains("open")){if(e.key==="Escape")closeModal();return}
    const k=e.key.toLowerCase(),step=2.1;let{x,y}=state.avatar;
    if(["arrowup","w"].includes(k))y-=step;else if(["arrowdown","s"].includes(k))y+=step;else if(["arrowleft","a"].includes(k))x-=step;else if(["arrowright","d"].includes(k))x+=step;else return;
    e.preventDefault();x=Math.max(4,Math.min(96,x));y=Math.max(8,Math.min(91,y));moveAvatar(x,y);
    const near=state.nodes.find(n=>isUnlocked(n)&&Math.hypot((n.x-x)*.85,n.y-y)<7);
    if(near)$("#worldTip").textContent="按 Enter 探索："+near.name;else $("#worldTip").textContent="继续走走，寻找下一个地点…";
    state.near=near?.id||null;
  });
  document.addEventListener("keydown",e=>{if(e.key==="Enter"&&!modal.classList.contains("open")&&state.near)visit(state.near)});
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");state.near=null}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>t.classList.remove("show"),2600)}
function save(){try{localStorage.setItem("soybean-odyssey-save-v1",JSON.stringify({discovered:[...state.discovered],inventory:[...state.inventory],avatar:state.avatar}))}catch(e){}}
init();
