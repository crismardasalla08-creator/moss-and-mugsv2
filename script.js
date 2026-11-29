const S={day:1,coins:120,xp:68,rating:4.8,served:0,orders:[
{name:"Milo",face:"🐻",item:"Honey Mint Tea",price:18,state:"waiting",time:0},
{name:"Pia",face:"🐰",item:"Berry Cookie Set",price:24,state:"waiting",time:0},
{name:"Nori",face:"🐱",item:"Warm Milk Tea",price:20,state:"waiting",time:0}
]};
const $=s=>document.querySelector(s);
function toast(t){const x=$("#toast");x.textContent=t;x.classList.add("show");clearTimeout(window.tt);window.tt=setTimeout(()=>x.classList.remove("show"),1800)}
function money(){ $("#coins").textContent=S.coins; $("#day").textContent=S.day; $("#rating").textContent=S.rating.toFixed(1); $("#xp").style.width=S.xp+"%"; }
function renderCustomers(){
 const area=$("#customerArea");
 area.innerHTML=S.orders.map((o,i)=>`<div class="customer ${o.state==="done"?"done":""} ${o.state==="waiting"?"waiting":""}">
   <div class="bubble">${o.state==="waiting"?"Waiting for "+o.item:o.state==="ready"?"Order ready!":"Paid ✓"}</div>
   <div class="face">${o.face}</div><small>${o.name}</small>
 </div>`).join("");
 const waiting=S.orders.filter(o=>o.state==="waiting").length;
 $("#orderBadge").textContent=waiting; $("#tillSmall").textContent=waiting+" orders";
}
function orderPanel(){
 $("#panelContent").innerHTML=`<h2>📋 Customer Orders</h2>
 <p>Serve the order first. The customer waits, then pays after receiving it.</p>`+
 S.orders.map((o,i)=>`<div class="orderCard">
 <h3>${o.face} ${o.name}</h3><p><b>${o.item}</b> · 🪙 ${o.price}</p>
 <button class="payBtn" data-i="${i}" ${o.state!=="waiting"?"disabled":""}>${o.state==="waiting"?"Prepare & hand over":"Completed ✓"}</button>
 </div>`).join("");
 document.querySelectorAll(".payBtn").forEach(b=>b.onclick=()=>serve(+b.dataset.i));
 $("#panel").classList.remove("hidden");
}
function serve(i){
 const o=S.orders[i]; if(!o||o.state!=="waiting")return;
 o.state="ready"; renderCustomers(); toast("Preparing "+o.item+"…");
 setTimeout(()=>{
   o.state="paid"; S.coins+=o.price; S.served++; S.xp=Math.min(100,S.xp+9);
   if(S.xp>=100){S.xp=12;S.rating=Math.min(5,S.rating+.1)}
   money();renderCustomers();orderPanel();
   toast(o.face+" paid 🪙 +"+o.price+" coins!");
 },1200);
}
$("#tillBtn").onclick=orderPanel;
$("#wholesaleBtn").onclick=()=>{S.coins=Math.max(0,S.coins-15);toast("Restocked tea, sweets and milk. -15 coins");money()};
$("#notebookBtn").onclick=()=>{ $("#panelContent").innerHTML=`<h2>📖 Notebook</h2><p><b>Day ${S.day}</b></p><p>Customers served: ${S.served}</p><p>Today the shop feels warm and busy. Keep your shelves stocked and make customers happy.</p>`;$("#panel").classList.remove("hidden")};
$("#editBtn").onclick=()=>{ $("#panelContent").innerHTML=`<h2>🔨 Edit Shop</h2><p>Cozy upgrades coming next: more shelves, tables, plants, signs and little decorations.</p><button class="payBtn" onclick="toast('A tiny plant was placed! 🌿');document.getElementById('panel').classList.add('hidden')">Add a plant · 10 coins</button>`;$("#panel").classList.remove("hidden")};
$("#endBtn").onclick=()=>{S.day++;S.served=0;S.orders.forEach(o=>o.state="waiting");money();renderCustomers();toast("Day "+S.day+" is open! 🌤️")};
$("#closePanel").onclick=()=>$("#panel").classList.add("hidden");
$("#panel").onclick=e=>{if(e.target.id==="panel")$("#panel").classList.add("hidden")};
document.querySelectorAll(".railBtn").forEach(b=>b.onclick=()=>{toast(b.dataset.tab==="orders"?"Orders are ready!":"That section is coming soon 🌿")});
$("#pause").onclick=()=>toast("The shop is still and cozy. ☁️");

window.addEventListener("load",()=>{
 const bar=$("#loadbar"),txt=$("#loadtext"),enter=$("#enter");let p=0;
 const msgs=["Opening the shop...","Setting the shelves...","Waking the customers...","Brewing the first pot..."];
 const t=setInterval(()=>{p+=25;bar.style.width=p+"%";txt.textContent=msgs[p/25-1]||msgs[3];if(p>=100){clearInterval(t);txt.style.display="none";enter.classList.remove("hidden")}},420);
 enter.onclick=()=>$("#splash").classList.add("hide");
});
money();renderCustomers();
