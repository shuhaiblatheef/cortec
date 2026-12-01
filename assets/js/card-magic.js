/* Product card hover "magic" — replaces productCard() from main.js.
   Load after main.js and before the page's own script. */

function productCard(pr){
  const use = inUse(pr);
  const why = pr.desc.split(/(?<=\.)\s/)[0];
  return `
  <a href="product.html?id=${pr.id}" class="card">
    <div class="media ${hasPhoto(pr)?'photo':''}">
      <div class="after" style="background-image:url('${use.img}')"></div>
      <span class="use-chip">● In use</span>
      <div class="disc"></div>
      <div class="ring"></div>
      <img src="${productImage(pr)}" alt="${pr.name}" loading="lazy">
      ${hasPhoto(pr)?'':`<div class="code">${pr.name}</div>`}
      ${pr.tag?`<span class="tag ${pr.eco?'eco':''}">${pr.tag}</span>`:(pr.eco?`<span class="tag eco">Eco</span>`:"")}
      <div class="glare"></div>
      <div class="peek">
        <div class="ind">${use.label}</div>
        <div class="why">${why}</div>
        <div class="chips">${pr.sizes.slice(0,3).map(s=>`<span>${s}</span>`).join("")}</div>
        <div class="acts">
          <button class="add" onclick="event.preventDefault();event.stopPropagation();addToCart('${pr.id}')">+ Add to Cart</button>
          <span class="more">Details →</span>
        </div>
      </div>
    </div>
    <div class="info">
      <div><h3>${pr.name}</h3><div class="cat">${catName(pr.cat)}</div></div>
      <div class="price">${fmt(pr.price)}${pr.price!=null?'<small>from</small>':''}</div>
    </div>
  </a>`;
}

/* 3D tilt + moving shine, one listener for every card on the page */
(function(){
  if (!window.matchMedia("(hover:hover)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.addEventListener("mousemove", e => {
    const m = e.target.closest && e.target.closest(".card .media");
    if (!m) return;
    const r = m.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    m.classList.add("tilting");
    m.style.setProperty("--ry", ((x - .5) * 10).toFixed(2) + "deg");
    m.style.setProperty("--rx", ((.5 - y) * 8).toFixed(2) + "deg");
    m.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
    m.style.setProperty("--my", (y * 100).toFixed(1) + "%");
  });
  document.addEventListener("mouseout", e => {
    const m = e.target.closest && e.target.closest(".card .media");
    if (!m || m.contains(e.relatedTarget)) return;
    m.classList.remove("tilting");
    m.style.setProperty("--rx", "0deg"); m.style.setProperty("--ry", "0deg");
  });
})();
