"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#nav");
  if (toggle && nav) {
    const closeMenu = () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
    toggle.addEventListener("click", () => { const isOpen=nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(isOpen)); });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", e => { if(e.key==="Escape") closeMenu(); });
  }
  const cards = Array.from(document.querySelectorAll(".work-card"));
  const filters = Array.from(document.querySelectorAll(".filter"));
  const search = document.getElementById("result-search");
  const status = document.getElementById("filter-status");
  let category = "all";
  const filterCards = () => {
    let shown=0;
    const term=(search?.value||"").trim().toLowerCase();
    cards.forEach(card => {
      const visible=(category==="all"||card.dataset.category===category)&&(!term||card.textContent.toLowerCase().includes(term));
      card.hidden=!visible; if(visible) shown++;
    });
    if(status) status.textContent=shown===0?"No matching results. Try another keyword or filter.":`Showing ${shown} of ${cards.length} evidence entries`;
    filters.forEach(btn => {const active=btn.dataset.filter===category;btn.classList.toggle("active",active);btn.setAttribute("aria-pressed",String(active));});
  };
  if (cards.length) {
    filters.forEach(btn => btn.addEventListener("click", () => {category=btn.dataset.filter;filterCards();}));
    search?.addEventListener("input",filterCards);
    filterCards();
    function revealHash() {
      let target; try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
      if(target?.classList.contains("work-card") && target.hidden) { category="all"; if(search)search.value="";filterCards(); requestAnimationFrame(()=>target.scrollIntoView({block:"start"})); }
    }
    window.addEventListener("hashchange", revealHash);
    revealHash();
  }
  const dialog = document.getElementById("evidence-dialog");
  if(dialog && typeof dialog.showModal==="function") {
    const image=document.getElementById("dialog-image"), caption=document.getElementById("dialog-caption"), original=document.getElementById("dialog-original");
    let trigger=null;
    document.querySelectorAll("a.evidence").forEach(link=>link.addEventListener("click", e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
      e.preventDefault();trigger=link;
      image.src=link.href; image.alt=link.querySelector("img")?.alt||"Historical source evidence";
      caption.textContent=link.textContent.trim().replace(/↗/g,"").trim(); original.href=link.href;
      dialog.showModal();
    }));
    document.getElementById("dialog-close").addEventListener("click",()=>dialog.close());
    dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    dialog.addEventListener("close",()=>{trigger?.focus();});
  }
});
