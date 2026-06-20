
import {companies} from "./data.js";
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
const grid=document.querySelector("#companyGrid");
const filters=document.querySelector("#portfolioFilters");
const dialog=document.querySelector("#companyDialog");
const dialogBody=document.querySelector("#companyDialogBody");
const closeButton=document.querySelector("#companyDialogClose");
const sectors=["All",...new Set(companies.map(c=>c.sector))];
let active="All";

function render(){
  filters.innerHTML=sectors.map(s=>`<button class="${s===active?"active":""}" data-filter="${esc(s)}">${esc(s)}</button>`).join("");
  const shown=active==="All"?companies:companies.filter(c=>c.sector===active);
  grid.innerHTML=shown.map(c=>`
  <article class="company-card" style="--card-accent:${esc(c.accent)}">
    <div class="company-icon">${esc(c.initials)}</div>
    <h3>${esc(c.name)}</h3>
    <p>${esc(c.summary)}</p>
    <div class="card-meta"><span class="badge">${esc(c.sector)}</span><span class="badge">${esc(c.ownership)}</span></div>
    <div class="card-action"><span>${esc(c.status)}</span><button data-company="${esc(c.id)}">View company →</button></div>
  </article>`).join("");
}
function openCompany(id){
  const c=companies.find(item=>item.id===id);
  if(!c)return;
  dialogBody.innerHTML=`
  <div class="modal-symbol" style="background:${esc(c.accent)}">${esc(c.initials)}</div>
  <span class="eyebrow">${esc(c.sector)}</span>
  <h2>${esc(c.name)}</h2>
  <p>${esc(c.description)}</p>
  <div class="modal-table">
    <div><small>Ownership</small><strong>${esc(c.ownership)}</strong></div>
    <div><small>Status</small><strong>${esc(c.status)}</strong></div>
    <div><small>Sector</small><strong>${esc(c.sector)}</strong></div>
    <div><small>Parent group</small><strong>BMD Inc.</strong></div>
  </div>`;
  dialog.showModal();
}
filters.addEventListener("click",event=>{
  const button=event.target.closest("[data-filter]");
  if(!button)return;
  active=button.dataset.filter;
  render();
});
grid.addEventListener("click",event=>{
  const button=event.target.closest("[data-company]");
  if(button)openCompany(button.dataset.company);
});
closeButton.addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close()});
render();
