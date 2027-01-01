const $=s=>document.querySelector(s), esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const d=window.PORTFOLIO,p=d.profile;
function safe(u){try{let x=new URL(u,location.href);return ["http:","https:","mailto:"].includes(x.protocol)?x.href:"#"}catch{return "#"}}
function ext(u,t){return u?`<a href="${safe(u)}" target="_blank" rel="noreferrer">${t} ↗</a>`:""}
$("#intro").textContent=p.intro;$("#aboutText").textContent=p.about;$("#resume").href=p.resume||"#";$("#email").textContent=p.email+" ↗";$("#email").href="mailto:"+p.email;$("#github").href=p.github||"#";
$("#social").innerHTML=ext(p.github,"GITHUB")+" "+ext(p.linkedin,"LINKEDIN")+` <a href="mailto:${esc(p.email)}">EMAIL ↗</a>`;
$("#interests").innerHTML=(p.interests||[]).map(x=>`<li>${esc(x)}</li>`).join("");
function projectList(filter="All"){
 let cats=["All",...new Set(d.projects.map(x=>x.category))];
 $("#filters").innerHTML=cats.map(c=>`<button class="${c===filter?"active":""}" data-filter="${esc(c)}">${esc(c)}</button>`).join("");
 $("#projects").innerHTML=d.projects.filter(x=>filter==="All"||x.category===filter).map((x)=>`<article class="project reveal" data-id="${d.projects.indexOf(x)}"><button class="project-open"><div class="visual ${esc(x.visual)}"><small>${esc(x.category)} / ${esc(x.year)}</small><b>${esc(x.visual==="claims"?"CLAIMS / 01":x.visual==="churn"?"RETENTION":x.visual==="auth"?"IDENTITY ↗":x.visual==="marketing"?"CAMPAIGN / ROI":x.title)}</b><i>✳</i></div><div class="project-info"><small>${esc(x.year)} / ${esc(x.category)}</small><h3>${esc(x.title)} <span>↗</span></h3><p>${esc(x.subtitle)}</p><div class="tags">${x.stack.map(t=>`<span>${esc(t)}</span>`).join("")}</div></div></button></article>`).join("");
 $("#filters").querySelectorAll("button").forEach(b=>b.onclick=()=>projectList(b.dataset.filter));
 $("#projects").querySelectorAll(".project-open").forEach(b=>b.onclick=()=>open(d.projects[Number(b.closest(".project").dataset.id)]));
 reveal();
}
function open(x){$("#dCategory").textContent=x.category+" / "+x.year;$("#dTitle").textContent=x.title;$("#dDescription").textContent=x.description;$("#dStack").innerHTML=x.stack.map(t=>`<span>${esc(t)}</span>`).join("");$("#dLinks").innerHTML=ext(x.github,"SOURCE CODE")+" "+ext(x.demo,"LIVE DEMO");$("#detail").showModal()}
function timeline(id,items,kind){$(id).innerHTML=items.length?items.map(x=>`<article class="timeline reveal"><small>${esc(x.period||"")}</small><h3>${esc(x.role||x.qualification)}</h3><p>${esc(x.organization||x.institution)}</p><div>${esc(x.details||"")}</div></article>`).join(""):""}
timeline("#experience",d.experience,"experience");timeline("#education",d.education,"education");
$("#certCount").textContent=String(d.certifications.length).padStart(2,"0");$("#achCount").textContent=String(d.achievements.length).padStart(2,"0");
$("#certs").innerHTML=d.certifications.length?d.certifications.map((x,i)=>`<article class="credential reveal"><small>C${String(i+1).padStart(2,"0")}</small><div><h3>${esc(x.name)}</h3><p>${esc(x.issuer)} · ${esc(x.date)}</p></div>${ext(x.credential,"VERIFY")}</article>`).join(""):`<p class="empty">Certifications will be listed here.</p>`;
$("#achievements").innerHTML=d.achievements.length?d.achievements.map(x=>`<article class="credential reveal"><small>✳</small><div><h3>${esc(x.title)}</h3><p>${esc(x.organization)} · ${esc(x.date)}</p><p>${esc(x.details)}</p></div>${ext(x.link,"DETAILS")}</article>`).join(""):"";
$("#skills").innerHTML=d.skills.map((x,i)=>`<div class="skill-row reveal"><small>0${i+1}</small><h3>${esc(x.group)}</h3><div class="tags">${x.items.map(t=>`<span>${esc(t)}</span>`).join("")}</div></div>`).join("");
$("#year").textContent=new Date().getFullYear();
$("#menu").onclick=()=>$("#nav").classList.toggle("open");$("#nav").querySelectorAll("a").forEach(a=>a.onclick=()=>$("#nav").classList.remove("open"));
$("#close").onclick=()=>$("#detail").close();$("#detail").onclick=e=>{if(e.target===$("#detail"))$("#detail").close()};
function reveal(){if(!("IntersectionObserver"in window)){document.querySelectorAll(".reveal").forEach(x=>x.classList.add("seen"));return}let o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("seen");o.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".reveal:not(.seen)").forEach(x=>o.observe(x))}
projectList();reveal();