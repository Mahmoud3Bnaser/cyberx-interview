const map = document.getElementById("map");
const view = document.getElementById("view");

const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// بيعزل كل جملة إنجليزي جوه الكلام العربي عشان الترتيب والعلامات ميتلخبطوش
const LATIN = /[A-Za-z][A-Za-z'-]*(?:(?: & | )[A-Za-z][A-Za-z'-]*)*|\d+(?:–\d+|%)/g;
function t(text) {
  if (!/[\u0600-\u06FF]/.test(text)) return `<span class="en" dir="ltr" lang="en">${escapeHtml(text)}</span>`;
  let out = "", last = 0;
  for (const m of text.matchAll(LATIN)) {
    out += escapeHtml(text.slice(last, m.index)) + `<bdi dir="ltr" lang="en">${escapeHtml(m[0])}</bdi>`;
    last = m.index + m[0].length;
  }
  return out + escapeHtml(text.slice(last));
}

const branches = (items, cls = "") => `<ul class="branches ${cls}">${items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>`;
const chips = (items) => `<ul class="chips">${items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>`;

/* ---------- الخريطة ---------- */
const node = (id) => {
  const s = SECTIONS[id];
  return `<a class="node ${s.lane}" href="#${id}" data-id="${id}"><b>${t(s.title)}</b>${s.meta ? `<small>${t(s.meta)}</small>` : ""}</a>`;
};
const wire = '<i class="wire"></i>';
const fork = (d) => `<svg class="fork" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
const lane = (k) => `<div class="lane">${["questions", "scenarios", "task"].map((p) => node(`${k}-${p}`)).join(wire)}</div>`;

map.innerHTML = `
  <h1><span dir="ltr" lang="en">CyberX Interview</span></h1>
  <div class="flow">
    ${node("start")}${wire}${node("common")}
    ${fork("M50 0V15M25 30V15H75V30")}
    <div class="lanes">${lane("hr")}${lane("pr")}</div>
    ${fork("M25 0V15H75V0M50 15V30")}
    ${node("score")}
  </div>`;

/* ---------- المحتوى ---------- */
const render = {
  notes: (s) => `<div class="notes">${s.notes.map((n) => `<section><h3>${t(n.h)}</h3><p>${t(n.p)}</p></section>`).join("")}</div>`,

  questions: (s) => `
    <p class="note">${t(s.note)}</p>
    <ol class="tree">${s.items.map((i, n) => `
      <li><span class="num">${n + 1}</span>
        <div class="card"><p>${t(i.q)}</p><div class="goal"><span>بتختبر</span>${t(i.goal)}</div></div>
      </li>`).join("")}</ol>
    <details class="follow" ${s.followOpen ? "open" : ""}>
      <summary>${t("Follow-up بعد كل إجابة")}</summary>
      ${branches(FOLLOW_UPS)}
    </details>`,

  scenarios: (s, n, id) => {
    const c = s.items[n - 1];
    return `
    <nav class="steps" aria-label="السيناريوهات">${s.items.map((x, i) => `<a href="#${id}/${i + 1}" ${i + 1 === n ? 'aria-current="true"' : ""} aria-label="سيناريو ${i + 1}">${i + 1}</a>`).join("")}</nav>
    <div class="title-row"><h3>${t(c.title)}</h3>${c.level ? `<span class="level">${t(c.level)}</span>` : ""}</div>
    <section class="say"><h4>اقرا بصوت عالي</h4>
      ${c.story.map((p) => `<p>${t(p)}</p>`).join("")}
      ${c.people ? `<div class="people">${c.people.map((p) => `<div><b>${t(p.name)}</b><p>${t(p.text)}</p></div>`).join("")}</div>` : ""}
      <p class="ask">${t(c.ask)}</p>
    </section>
    <p class="hint">${t("سيبه يفكر، وماتديلوش حلول أو Tips.")}</p>
    ${c.more ? `${wire}<section class="part"><h4>أسئلة التصعيد</h4>${branches(c.more)}</section>` : ""}
    ${c.then ? `${wire}<section class="part"><h4>بعد ما يشرح، قوله</h4><p class="then">${t(c.then)}</p></section>` : ""}
    ${wire}<section class="part evals"><h4>أنت بتقيم</h4>${chips(c.evals)}</section>`;
  },

  task: (s) => `
    <div class="title-row"><h3>${t(s.heading)}</h3><span class="level">${t(s.meta)}</span></div>
    <section class="say"><h4>${t(s.sayLabel)}</h4><p class="ask">${t(s.say)}</p></section>
    ${wire}<section class="part"><h4>${t(s.listLabel)}</h4>${branches(s.list)}</section>`,

  score: (s) => `
    <p class="note">${t(s.note)}</p>
    <ol class="scale">${s.levels.map((l, i) => `<li style="--n:${i + 1}"><b>${i + 1}</b><p>${t(l)}</p></li>`).join("")}</ol>`,
};

function links(s, id, n) {
  if (s.type === "scenarios" && n < s.items.length)
    return `<a class="btn ${s.lane}" href="#${id}/${n + 1}">السيناريو اللي بعده</a>`;
  return s.next.map((k) => `<a class="btn ${SECTIONS[k].lane}" href="#${k}">${s.nextLabel ? t(s.nextLabel) : "التالي: " + t(SECTIONS[k].title)}</a>`).join("");
}

function show(moveToTop) {
  const [rawId, rawN] = location.hash.slice(1).split("/");
  if (rawId === "map") return;
  const id = Object.hasOwn(SECTIONS, rawId) ? rawId : "start";
  const s = SECTIONS[id];
  const n = s.type === "scenarios" ? Math.min(Math.max(parseInt(rawN, 10) || 1, 1), s.items.length) : 0;

  view.className = s.lane;
  view.innerHTML = `<header><h2>${t(s.title)}</h2></header><div class="body">${render[s.type](s, n, id)}<div class="next">${links(s, id, n)}</div></div>`;
  map.querySelectorAll(".node").forEach((a) => a.toggleAttribute("aria-current", a.dataset.id === id));

  if (!moveToTop) return;
  if (matchMedia("(max-width: 899px)").matches) view.scrollIntoView();
  else scrollTo(0, 0);
  view.focus({ preventScroll: true });
}

document.getElementById("toMap").addEventListener("click", (e) => {
  e.preventDefault();
  scrollTo(0, 0);
});
// لو ضغط على نفس المكان اللي هو فيه، على الموبايل لازم ينزل للمحتوى برضه
map.addEventListener("click", (e) => {
  const a = e.target.closest("a.node");
  if (a && a.hash === location.hash) show(true);
});
addEventListener("hashchange", () => show(true));
show(location.hash.length > 1);

// زرار "الخريطة" يظهر بس لما الخريطة تختفي من الشاشة
new IntersectionObserver(([e]) => { document.getElementById("toMap").hidden = e.isIntersecting; }).observe(map.querySelector(".flow"));
