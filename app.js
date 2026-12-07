"use strict";
const $ = s => document.querySelector(s);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const I18N = {
  uz: { home:"Bosh sahifa", all:"Barcha kinolar", genres:"Janrlar", popular:"Mashhur kinolar", new:"Yangi kinolar", fav:"Sevimlilar", search:"Qidiruv", register:"Ro‘yxatdan o‘tish",
    heroT:"Kino olamiga xush kelibsiz", heroP:"Mashhur filmlar katalogi: qidiring, saralang va sevimlilaringizni saqlang.",
    ph:"Nom, janr yoki yil bo‘yicha qidirish", allG:"Barcha janrlar", allY:"Barcha yillar", s0:"Odatiy tartib", s1:"Reyting bo‘yicha", s2:"Alifbo bo‘yicha", s3:"Yangilari birinchi",
    details:"Batafsil", addFav:"Sevimlilarga qo‘shish", rmFav:"Sevimlilardan olish", added:"Sevimlilarga qo‘shildi", removed:"Sevimlilardan olindi",
    count:"ta kino", empty:"Hech narsa topilmadi. Qidiruv yoki filtrni o‘zgartiring.", year:"Yil", rating:"Reyting", runtime:"Davomiyligi", genre:"Janr", director:"Rejissyor", cast:"Aktyorlar",
    trailer:"Trailerni ko‘rish", noDesc:"Tavsif hali qo‘shilmagan.", min:"daq", name:"Ism", pass:"Parol", cancel:"Bekor qilish",
    eName:"Ismni kiriting (kamida 2 belgi)", eMail:"To‘g‘ri email kiriting", ePass:"Parol kamida 6 belgi bo‘lsin", okReg:"Ro‘yxatdan o‘tdingiz!" },
  en: { home:"Home", all:"All movies", genres:"Genres", popular:"Popular", new:"New releases", fav:"Favorites", search:"Search", register:"Sign up",
    heroT:"Welcome to the world of cinema", heroP:"A catalog of famous films: search, sort and save your favorites.",
    ph:"Search by title, genre or year", allG:"All genres", allY:"All years", s0:"Default order", s1:"By rating", s2:"A–Z", s3:"Newest first",
    details:"Details", addFav:"Add to favorites", rmFav:"Remove from favorites", added:"Added to favorites", removed:"Removed from favorites",
    count:"movies", empty:"Nothing found. Change the search or filters.", year:"Year", rating:"Rating", runtime:"Runtime", genre:"Genre", director:"Director", cast:"Cast",
    trailer:"Watch trailer", noDesc:"No description yet.", min:"min", name:"Name", pass:"Password", cancel:"Cancel",
    eName:"Enter your name (2+ characters)", eMail:"Enter a valid email", ePass:"Password must be 6+ characters", okReg:"You are signed up!" },
  ru: { home:"Главная", all:"Все фильмы", genres:"Жанры", popular:"Популярные", new:"Новинки", fav:"Избранное", search:"Поиск", register:"Регистрация",
    heroT:"Добро пожаловать в мир кино", heroP:"Каталог известных фильмов: ищите, сортируйте и сохраняйте избранное.",
    ph:"Поиск по названию, жанру или году", allG:"Все жанры", allY:"Все годы", s0:"По умолчанию", s1:"По рейтингу", s2:"По алфавиту", s3:"Сначала новые",
    details:"Подробнее", addFav:"В избранное", rmFav:"Убрать из избранного", added:"Добавлено в избранное", removed:"Удалено из избранного",
    count:"фильмов", empty:"Ничего не найдено. Измените поиск или фильтры.", year:"Год", rating:"Рейтинг", runtime:"Длительность", genre:"Жанр", director:"Режиссёр", cast:"В ролях",
    trailer:"Смотреть трейлер", noDesc:"Описание пока не добавлено.", min:"мин", name:"Имя", pass:"Пароль", cancel:"Отмена",
    eName:"Введите имя (минимум 2 символа)", eMail:"Введите корректный email", ePass:"Пароль не короче 6 символов", okReg:"Вы зарегистрированы!" }
};
const GN = {
  uz: { A:"Sarguzasht", F:"Fantastika", K:"Komediya", D:"Drama", M:"Multfilmlar", O:"Oilaviy kinolar", T:"Detektiv", H:"Tarixiy", R:"Triller", N:"Animatsiya" },
  en: { A:"Adventure", F:"Sci-Fi", K:"Comedy", D:"Drama", M:"Cartoons", O:"Family", T:"Detective", H:"Historical", R:"Thriller", N:"Animation" },
  ru: { A:"Приключения", F:"Фантастика", K:"Комедия", D:"Драма", M:"Мультфильмы", O:"Семейные", T:"Детектив", H:"Исторические", R:"Триллер", N:"Анимация" }
};

const state = { lang: store.get("lang", "uz"), theme: store.get("theme", "dark"), fav: new Set(store.get("fav", [])), view: "home" };
const t = k => I18N[state.lang][k] || k;
const gn = g => GN[state.lang][g];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));

// Har bir film uchun noyob poster rangi (nom asosida)
function hue(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
function posterStyle(m) {
  if (m.poster) return `--pg:url('${esc(m.poster)}')`;
  const h = hue(m.title);
  return `--pg:linear-gradient(155deg,hsl(${h},60%,38%),hsl(${(h + 50) % 360},55%,16%))`;
}
const trailerUrl = m => "https://www.youtube.com/results?search_query=" + encodeURIComponent(m.title + " " + m.year + " official trailer");

function applyI18n() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i]").forEach(e => e.textContent = t(e.dataset.i));
  document.querySelectorAll("[data-p]").forEach(e => e.placeholder = t(e.dataset.p));
  const fill = (el, items) => { const v = el.value; el.innerHTML = items.map(([a, b]) => `<option value="${a}">${esc(b)}</option>`).join(""); el.value = v || items[0][0]; };
  fill($("#fg"), [["", t("allG")], ...GENRES.map(g => [g, gn(g)])]);
  const years = [...new Set(MOVIES.map(m => m.year))].sort((a, b) => b - a);
  fill($("#fy"), [["", t("allY")], ...years.map(y => [y, y])]);
  fill($("#fs"), [["0", t("s0")], ["1", t("s1")], ["2", t("s2")], ["3", t("s3")]]);
}

function list() {
  const q = $("#q").value.trim().toLowerCase(), g = $("#fg").value, y = $("#fy").value, s = $("#fs").value;
  let r = MOVIES.filter(m => (!g || m.g === g) && (!y || m.year === +y) &&
    (!q || (m.title + " " + gn(m.g) + " " + m.year).toLowerCase().includes(q)));
  if (state.view === "fav") r = r.filter(m => state.fav.has(m.id));
  if (state.view === "popular") r = r.slice(0, 30);
  if (state.view === "new") r = r.filter(m => m.year >= 2010).sort((a, b) => b.year - a.year);
  if (s === "1") r = [...r].sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
  if (s === "2") r = [...r].sort((a, b) => a.title.localeCompare(b.title));
  if (s === "3") r = [...r].sort((a, b) => b.year - a.year);
  return r;
}

function card(m) {
  const on = state.fav.has(m.id);
  return `<article class="card"><div class="poster" style="${posterStyle(m)}" data-l="${esc(m.title[0])}">
    <button class="heart ${on ? "on" : ""}" data-fav="${m.id}" aria-label="${esc(on ? t("rmFav") : t("addFav"))}" aria-pressed="${on}">${on ? "♥" : "♡"}</button>
    <b>${esc(m.title)}</b></div>
    <div class="info"><div class="meta"><span>${m.year}</span><span>★ ${m.rating ?? "—"}</span></div>
    <span class="muted">${esc(gn(m.g))}</span>
    <button data-open="${m.id}">${t("details")}</button></div></article>`;
}

function render() {
  const r = list();
  $("#grid").innerHTML = r.map(card).join("");
  $("#count").textContent = r.length + " " + t("count");
  $("#empty").hidden = r.length > 0;
  $("#title").textContent = t(state.view);
  $("#hero").hidden = state.view !== "home";
  document.querySelectorAll(".links [data-v]").forEach(b => b.classList.toggle("on", b.dataset.v === state.view));
}

function openModal(id) {
  const m = MOVIES.find(x => x.id === id);
  $("#mbody").innerHTML = `<button class="x" id="mx" aria-label="Close">✕</button><div class="m">
    <div class="poster" style="${posterStyle(m)}" data-l="${esc(m.title[0])}"><b>${esc(m.title)}</b></div>
    <div><h3>${esc(m.title)}</h3><p>${esc(m.desc || t("noDesc"))}</p>
    <dl><dt>${t("genre")}</dt><dd>${esc(gn(m.g))}</dd><dt>${t("year")}</dt><dd>${m.year}</dd>
    <dt>${t("rating")}</dt><dd>${m.rating ?? "—"}</dd><dt>${t("runtime")}</dt><dd>${m.runtime ? m.runtime + " " + t("min") : "—"}</dd>
    <dt>${t("director")}</dt><dd>${esc(m.director || "—")}</dd><dt>${t("cast")}</dt><dd>${esc(m.cast ? m.cast.join(", ") : "—")}</dd></dl>
    <a class="cta" style="display:inline-block;text-decoration:none" href="${trailerUrl(m)}" target="_blank" rel="noopener">▶ ${t("trailer")}</a></div></div>`;
  $("#modal").showModal();
  $("#mx").onclick = () => $("#modal").close();
}

let toastT;
function toast(msg) { const e = $("#toast"); e.textContent = msg; e.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("show"), 2200); }

function setTheme(th) { state.theme = th; document.documentElement.dataset.theme = th; $("#theme").textContent = th === "dark" ? "🌙" : "☀️"; store.set("theme", th); }
function go(v) { state.view = v; $("#links").classList.remove("open"); render(); }

// Auth adapter: bu yerga Supabase yoki Firebase ulanadi.
// Supabase: const { error } = await supabase.auth.signUp({ email, password, options:{ data:{ name } } });
// Firebase: await createUserWithEmailAndPassword(auth, email, password);
const Auth = { async signUp({ name, email, password }) { await new Promise(r => setTimeout(r, 400)); store.set("user", { name, email }); return { ok: true }; } };

function init() {
  $("#grid").innerHTML = Array.from({ length: 12 }, () => '<div class="sk"></div>').join("");
  $("#lang").value = state.lang;
  setTheme(state.theme);
  applyI18n();
  setTimeout(render, 500);

  $("#lang").onchange = e => { state.lang = e.target.value; store.set("lang", state.lang); applyI18n(); render(); };
  $("#theme").onclick = () => setTheme(state.theme === "dark" ? "light" : "dark");
  $("#burger").onclick = () => $("#links").classList.toggle("open");
  document.querySelectorAll("[data-v]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); go(b.dataset.v); }));
  $("#heroBtn").onclick = () => go("all");
  $("#goSearch").onclick = () => { $("#links").classList.remove("open"); $("#q").focus(); };
  ["#q", "#fg", "#fy", "#fs"].forEach(s => $(s).addEventListener(s === "#q" ? "input" : "change", () => { if (state.view === "home") state.view = "all"; render(); }));

  $("#grid").addEventListener("click", e => {
    const f = e.target.closest("[data-fav]"), o = e.target.closest("[data-open]");
    if (f) {
      const id = +f.dataset.fav;
      if (state.fav.has(id)) { state.fav.delete(id); toast(t("removed")); } else { state.fav.add(id); toast(t("added")); }
      store.set("fav", [...state.fav]); render();
    } else if (o) openModal(+o.dataset.open);
  });
  $("#modal").addEventListener("click", e => { if (e.target.id === "modal") $("#modal").close(); });

  $("#reg").onclick = () => $("#authd").showModal();
  $("#cancel").onclick = () => $("#authd").close();
  $("#form").addEventListener("submit", async e => {
    e.preventDefault();
    const v = { name: $("#rn").value.trim(), email: $("#re").value.trim(), password: $("#rp").value };
    const errs = [v.name.length < 2 ? t("eName") : "", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) ? "" : t("eMail"), v.password.length < 6 ? t("ePass") : ""];
    ["#en1", "#en2", "#en3"].forEach((s, i) => $(s).textContent = errs[i]);
    if (errs.some(Boolean)) return;
    const res = await Auth.signUp(v);
    if (res.ok) { $("#authd").close(); $("#form").reset(); toast(t("okReg")); }
  });
}
init();
