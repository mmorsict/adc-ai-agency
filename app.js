const agents=[
["AG-001","Chief of Staff / Project Manager"],["AG-002","Research & Market Intelligence"],
["AG-003","Product Strategist"],["AG-004","Product Creator"],
["AG-005","Brand & Social Media Strategist"],["AG-006","Copywriter"],
["AG-007","Creative Director"],["AG-008","Scriptwriter"],
["AG-009","Video & Animation Producer"],["AG-010","Quality Assurance"],
["AG-011","Business Analyst"],["AG-012","Sales & Partnership"]
];
const list=document.getElementById("agentList");
list.innerHTML=agents.map(([id,name])=>`<div class="agent"><span class="agent-id">${id}</span><b>${name}</b><small>Defined · Runtime not connected</small></div>`).join("");
let installPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;document.getElementById("installBtn").classList.remove("hidden")});
document.getElementById("installBtn").addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;document.getElementById("installBtn").classList.add("hidden")});
if("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
