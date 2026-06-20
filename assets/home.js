
import {companies,news} from "./data.js";
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
const companyGrid=document.querySelector("#homeCompanies");
const feature=document.querySelector("#newsFeature");
const list=document.querySelector("#newsList");

companyGrid.innerHTML=companies.slice(0,6).map(c=>`
<article class="company-card" style="--card-accent:${esc(c.accent)}">
  <div class="company-icon">${esc(c.initials)}</div>
  <h3>${esc(c.name)}</h3>
  <p>${esc(c.summary)}</p>
  <div class="card-meta"><span class="badge">${esc(c.sector)}</span><span class="badge">${esc(c.ownership)}</span></div>
  <div class="card-action"><span>${esc(c.status)}</span><a href="companies.html">Portfolio →</a></div>
</article>`).join("");

if(news.length){
  const first=news[0];
  feature.innerHTML=`<small>${esc(first.category)} · ${esc(first.date)}</small><h3>${esc(first.title)}</h3><p>${esc(first.text)}</p>`;
  list.innerHTML=news.slice(1).map(n=>`<article class="news-item"><small>${esc(n.category)} · ${esc(n.date)}</small><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></article>`).join("");
}
