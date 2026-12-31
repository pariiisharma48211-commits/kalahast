const HERO = "images/hero.jpg";
const CATS = [
  "Home Décor",
  "Lighting & Jhoomars",
  "Traditional Crafts",
  "Handmade Gifts",
  "Decorative Art",
  "Custom Creations",
];
const ST = [
  "New Enquiry",
  "Awaiting Artisan Response",
  "Quote Sent",
  "Accepted",
  "In Production",
  "Ready for Dispatch",
  "Shipped",
  "Delivered",
  "Completed",
  "Cancelled",
];
const A = [
  ["Meera Devi", "Jaipur", "Beaded jhoomars", 14],
  ["Imran Ansari", "Moradabad", "Brass work", 20],
  ["Lakshmi Ammal", "Thanjavur", "Palm leaf craft", 25],
  ["Ramesh Kumhar", "Khurja", "Pottery", 18],
  ["Sunita Mahato", "Ranchi", "Bamboo weaving", 9],
  ["Farida Begum", "Lucknow", "Fabric ornaments", 11],
  ["Joseph Lakra", "Ranchi", "Wood carving", 16],
  ["Kavita Sharma", "Noida", "Festive décor", 6],
].map((a, i) => ({
  id: i + 1,
  n: a[0],
  loc: a[1],
  sk: a[2],
  yr: a[3],
  ver: 1,
  story: `I learnt ${a[2].toLowerCase()} in my community and have practised it for ${a[3]} years. Each piece is shaped by hand, and I enjoy adapting it to the home it is going to.`,
  phone: "",
  custom: 1,
}));
const P =
  "Mirror bead jhoomar,1,1,1450;Shell drop jhoomar,1,1,1100;Brass diya pair,2,0,650;Hammered brass bowl,2,0,900;Brass hanging lamp,2,1,2200;Palm leaf basket,3,2,480;Woven jewellery box,3,3,520;Blue pottery vase,4,0,850;Glazed tea cup set,4,3,720;Terracotta planter,4,0,390;Bamboo lamp shade,5,1,980;Bamboo serving tray,5,2,560;Bamboo wall basket,5,4,640;Fabric bead necklace,6,3,350;Tassel earrings,6,3,220;Carved wooden frame,7,4,800;Wooden spice box,7,2,950;Toran door hanging,8,4,450;Festive gift hamper,8,3,1200;Name plate to order,8,5,750"
    .split(";")
    .map((s, i) => {
      let [n, a, c, pr] = s.split(",");
      return {
        id: i + 1,
        n,
        a: +a,
        c: +c,
        pr: +pr,
        d: `Handmade ${n.toLowerCase()}. Small variations in shape and colour are part of hand work.`,
        mat: [
          "Glass beads, iron, cotton thread",
          "Brass",
          "Palm leaf, natural dye",
          "Fired clay, glaze",
          "Bamboo",
          "Fabric, beads, thread",
          "Seasoned wood",
          "Cloth, paper, wire",
        ][a - 1],
        dim: "About 30 × 20 cm",
        days: 3 + (i % 8),
        custom: i % 3 != 2,
        qty: i == 8 ? 0 : 2 + (i % 7),
        pop: (i * 7) % 20,
        ok: 1,
        img: "",
      };
    });
const E = (id, p, q, s, buyer, city, price, bulk) => ({
  id,
  p,
  q,
  s,
  buyer,
  city,
  price,
  note: "Demonstration enquiry",
  contact: "demo@example.com",
  bulk,
  fee: s >= 3 && s < 9 ? 20 : 0,
  del: 0,
});
let D = {
  lang: "en",
  role: "customer",
  me: 1,
  fee: 20,
  A,
  P,
  O: [
    E(1, 1, 1, 0, "Demo: Asha", "Delhi"),
    E(2, 3, 4, 1, "Demo: Rohan", "Pune"),
    E(3, 8, 2, 2, "Demo: Neha", "Mumbai", 1800),
    E(4, 11, 1, 1, "Demo: Vikram", "Agra"),
    E(5, 18, 25, 0, "Demo: Hotel buyer", "Udaipur", 0, 1),
    E(6, 2, 1, 3, "Demo: Isha", "Delhi", 1100),
    E(7, 6, 6, 4, "Demo: Kabir", "Chennai", 2880),
    E(8, 16, 2, 6, "Demo: Sara", "Bengaluru", 1600),
    E(9, 14, 3, 8, "Demo: Dev", "Kolkata", 1050),
  ],
  R: [],
  draft: {},
};
D.A.push({
  id: 9,
  n: "Demo applicant: Pooja",
  loc: "Meerut",
  sk: "Crochet",
  yr: 4,
  ver: 0,
  story: "I make crochet home accessories.",
  phone: "",
  custom: 1,
});
try {
  D = JSON.parse(localStorage.kalast) || D;
} catch (e) {}
const $ = (id) => document.getElementById(id),
  esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";"),
  t = (e, h) => (D.lang == "hi" ? h : e),
  rs = (n) => "₹" + Number(n).toLocaleString("en-IN");
const art = (i) => D.A.find((a) => a.id == i),
  prod = (i) => D.P.find((p) => p.id == i),
  live = () => D.P.filter((p) => p.ok == 1 && art(p.a).ver == 1);
function save() {
  try {
    localStorage.kalast = JSON.stringify(D);
  } catch (e) {
    toast(
      "Storage is full or blocked. Changes last only until you close this page.",
    );
  }
}
let tm;
function toast(m) {
  $("toast").textContent = m;
  clearTimeout(tm);
  tm = setTimeout(() => ($("toast").textContent = ""), 4000);
}
function done(m) {
  save();
  render();
  toast(m);
}
function pic(p) {
  if (p.img) return `<img class="im" src="${p.img}" alt="${esc(p.n)}">`;
  let k = [
    /jhoomar|lamp|toran/i,
    /pot|vase|cup|planter|bowl|diya/i,
    /basket|tray|box|hamper/i,
    /necklace|earring/i,
  ].findIndex((r) => r.test(p.n));
  if (k < 0) k = 4;
  let d = [
    "M100 5V30M60 55Q100 15 140 55ZM65 55V95M82 55V115M100 55V130M118 55V115M135 55V95M60 100l5-8 5 8-5 8zM95 135l5-8 5 8-5 8zM130 100l5-8 5 8-5 8z",
    "M75 30h50M82 30q4 15-2 22q-30 18-22 48q8 30 42 32q34-2 42-32q8-30-22-48q-6-7-2-22M62 80q38 14 76 0M60 96q40 14 80 0",
    "M45 65h110l-14 65H59zM70 65q0-40 30-40t30 40M50 85h100M54 105h92M75 65l5 65M100 65v65M125 65l-5 65",
    "M50 25q0 90 50 90t50-90M100 115l-10 14 10 14 10-14z",
    "M55 20h90v110H55zM68 33h64v84H68zM100 48l18 27-18 27-18-27z",
  ][k];
  return `<svg class="im" viewBox="0 0 200 150" role="img" aria-label="Drawing of ${esc(p.n)}" style="background:#f4ece3" fill="none" stroke="#7d1b3c" stroke-width="1.6"><path d="${d}"/></svg>`;
}
const av = (a) =>
  `<div class="av">${esc(a.n.replace("Demo applicant: ", "")[0])}</div>`;
const card = (p) =>
  `<article class="c"><a href="#p-${p.id}">${pic(p)}<h3>${esc(p.n)}</h3></a><b>${rs(p.pr)}</b><br>${esc(art(p.a).n)}, ${esc(art(p.a).loc)}<br><span class="ok">${t("Handmade", "हस्तनिर्मित")}</span> · ${p.qty > 0 ? t("Available", "उपलब्ध") : t("Made to order", "ऑर्डर पर")}</article>`;
const maker = (a) =>
  `<a class="c" href="#a-${a.id}">${av(a)}<h3>${esc(a.n)}</h3>${esc(a.sk)}, ${esc(a.loc)}<br><span class="m">Demo profile</span></a>`;
const inp = (n, l, type = "text", x = "required") =>
  `<label>${l}<input name="${n}" type="${type}" ${type == "number" ? 'min="1"' : ""} ${x}></label>`;
const area = (n, l) =>
  `<label>${l}<textarea name="${n}" required maxlength="600"></textarea></label>`;
const sel = (n, l, o) =>
  `<label>${l}<select name="${n}">${o.map((x, i) => `<option value="${i}">${esc(x)}</option>`).join("")}</select></label>`;
const form = (fn, body, btn, arg = 0) =>
  `<form class="c" onsubmit="event.preventDefault();${fn}(Object.fromEntries(new FormData(this)),${arg},this)">${body}<button class="p">${btn}</button></form>`;
function shrink(file, w = 600) {
  return new Promise((r) => {
    if (!file || !file.size) return r("");
    let i = new Image();
    i.onload = () => {
      let c = document.createElement("canvas"),
        k = Math.min(1, w / i.width);
      c.width = i.width * k;
      c.height = i.height * k;
      c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
      r(c.toDataURL("image/jpeg", 0.6));
    };
    i.onerror = () => {
      toast("That file is not a readable image.");
      r("");
    };
    i.src = URL.createObjectURL(file);
  });
}
const file = `<label>Photo<input type="file" name="photo" accept="image/*"></label>`;
async function enquire(f, id) {
  if (f.web) return;
  let p = prod(id);
  D.O.push({
    id: Date.now(),
    p: id,
    q: +f.q,
    s: 0,
    h: { 0: day() },
    buyer: f.buyer,
    contact: f.contact,
    city: f.city,
    note: f.note,
    ref: await shrink(f.photo),
    price: 0,
    del: 0,
    fee: 0,
    mine: 1,
  });
  location.hash = "requests";
  done("Enquiry sent. This is not yet a confirmed or paid order.");
}
function bulk(f) {
  D.O.push({
    id: Date.now(),
    p: 0,
    q: +f.q,
    s: 0,
    h: { 0: day() },
    buyer: f.buyer,
    contact: f.contact,
    city: f.city,
    note: CATS[f.cat] + ": " + f.note,
    bulk: 1,
    price: 0,
    del: 0,
    fee: 0,
    mine: 1,
  });
  location.hash = "requests";
  done("Bulk requirement sent to artisans.");
}
function set(id, s) {
  let o = D.O.find((o) => o.id == id);
  o.s = s;
  (o.h = o.h || {})[s] = day();
  if (s == 3 && o.p) o.due = Date.now() + prod(o.p).days * 864e5;
  if (s == 3) {
    o.price = o.price || prod(o.p).pr * o.q;
    o.fee = D.fee;
  }
  if (s == 9) o.fee = 0;
  done("Status: " + ST[s]);
}
function quote(f, id) {
  let o = D.O.find((o) => o.id == id);
  o.price = +f.price;
  o.del = +f.del || 0;
  o.by = D.me;
  o.s = 2;
  (o.h = o.h || {})[2] = day();
  done("Quote sent to the buyer.");
}
function accept(id) {
  let o = D.O.find((o) => o.id == id);
  if (!o.p) {
    D.P.push({
      id: Date.now(),
      n: "Bulk order",
      a: o.by,
      c: 5,
      pr: o.price,
      d: "",
      qty: 0,
      ok: 2,
    });
    o.p = D.P.at(-1).id;
  }
  set(id, 3);
}
const day = (d = Date.now()) =>
    new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
  no = (o) => "KL-" + (o.id < 1000 ? 1000 + o.id : String(o.id).slice(-6));
D.O.forEach((o) => {
  if (!o.due && o.s > 2 && o.s < 6) o.due = Date.now() + (o.id - 5) * 1728e5;
  if (o.id == 8 && !o.awb) {
    o.courier = "India Post (demo)";
    o.awb = "DEMO123456";
  }
});
function steps(o) {
  if (o.s == 9) return "<p><b>Cancelled</b></p>";
  return (
    '<ol class="tr">' +
    [
      [0, "Enquiry sent", "पूछताछ भेजी"],
      [2, "Price set", "कीमत तय"],
      [3, "Order accepted", "ऑर्डर पक्का"],
      [4, "Being made", "बन रहा है"],
      [5, "Packed", "पैक हो गया"],
      [6, "Shipped", "भेज दिया"],
      [7, "Delivered", "पहुँच गया"],
      [8, "Completed", "पूरा"],
    ]
      .map(([s, e, h]) => {
        let now = o.s == s || (s == 0 && o.s == 1);
        return `<li class="${o.s > s || now ? "d" : ""} ${now ? "now" : ""}">${t(e, h)}${o.h && o.h[s] ? ", " + o.h[s] : ""}${s == 6 && o.awb ? `<br>${esc(o.courier)}: ${esc(o.awb)}` : ""}</li>`;
      })
      .join("") +
    "</ol>"
  );
}
function ocard(o, who) {
  let p = o.p && prod(o.p),
    b = "",
    left =
      o.due && o.s > 2 && o.s < 6
        ? Math.ceil((o.due - Date.now()) / 864e5)
        : null;
  if (who == "art") {
    if (o.s < 3)
      b =
        form(
          "quote",
          inp("price", "Total price for all items (₹)", "number") +
            inp(
              "del",
              "Delivery charge (₹), 0 if none",
              "number",
              'min="0" value="0"',
            ),
          "Send quote",
          o.id,
        ) +
        `<div class="row">${p && o.s < 2 ? `<button onclick="set(${o.id},3)">Accept at listed price</button>` : ""}${p ? `<button onclick="set(${o.id},9)">Decline</button>` : ""}</div>`;
    else if (o.s == 5)
      b = form(
        "ship",
        inp("courier", "Courier or post") + inp("awb", "Tracking number"),
        "Mark as shipped",
        o.id,
      );
    else if (o.s < 8)
      b = `<button class="p" onclick="set(${o.id},${o.s + 1})">Mark as ${ST[o.s + 1]}</button>`;
    if (o.s > 2 && o.s < 6)
      b += form(
        "upd",
        inp("m", "Progress note for the buyer") + file,
        "Share update",
        o.id,
      );
    b += `<p>Customer: ${esc(o.contact)}</p>`;
  }
  if (who == "cus") {
    if (o.s == 2)
      b = `<div class="row"><button class="p" onclick="accept(${o.id})">Accept quote</button><button onclick="set(${o.id},9)">Cancel</button></div>`;
    if (o.s == 6 || o.s == 7)
      b = `<button class="p" onclick="set(${o.id},8)">I received it</button>`;
  }
  return `<div class="c"><h3>${no(o)}: ${esc(p ? p.n : "Bulk requirement")} × ${o.q}</h3>${o.s < 3 ? "Enquiry, not yet an order" : "No payment collected"}<br>${esc(o.buyer)}, ${esc(o.city)}<br><span class="m">${esc(o.note)}</span>${o.ref ? `<img class="im" src="${o.ref}" alt="Reference">` : ""}<br>${o.price ? `Price ${rs(o.price)} + delivery ${rs(o.del || 0)}` : "Price not yet quoted"}${left === null ? "" : `<br><b>Due ${day(o.due)} (${left < 0 ? -left + " days late" : left + " days left"})</b>`}${steps(o)}${(o.u || []).map((x) => `<p>${x.d}: ${esc(x.m)}</p>${x.img ? `<img class="im" src="${x.img}" alt="Progress photo">` : ""}`).join("")}${b}</div>`;
}
function ship(f, id) {
  let o = D.O.find((o) => o.id == id);
  o.courier = f.courier;
  o.awb = f.awb;
  set(id, 6);
}
async function upd(f, id) {
  let o = D.O.find((o) => o.id == id);
  (o.u = o.u || []).push({ d: day(), m: f.m, img: await shrink(f.photo) });
  done("Update shared with the buyer.");
}
function lookup(f) {
  let o = D.O.find(
    (o) => no(o) == f.n.trim().toUpperCase() && o.contact == f.c.trim(),
  );
  F.t = o && o.id;
  render();
  if (!o) toast("No order matches that number and contact.");
}
function setHero(f) {
  shrink(f, 1600).then((i) => {
    if (i) {
      D.hero = i;
      done("Banner updated.");
    }
  });
}
function setPhoto(id, f) {
  shrink(f).then((i) => {
    if (i) {
      prod(id).img = i;
      done("Photo added.");
    }
  });
}
function apply(f) {
  if (!f.ok) return toast("Please give consent to continue.");
  D.A.push({
    id: Date.now(),
    n: f.n,
    loc: f.loc,
    sk: f.sk,
    yr: +f.yr,
    story: f.story,
    phone: f.share ? f.phone.replace(/\D/g, "") : "",
    ver: 0,
    custom: 1,
    lang: f.pl,
  });
  let a = D.A.at(-1);
  shrink(f.photo).then((img) => {
    D.P.push({
      id: Date.now(),
      n: f.pn,
      a: a.id,
      c: +f.cat,
      pr: +f.pr,
      d: f.story,
      mat: "To be added",
      dim: "To be added",
      days: 7,
      custom: true,
      qty: 1,
      pop: 0,
      ok: 0,
      img,
    });
    D.draft = {};
    D.me = a.id;
    location.hash = "home";
    done("Profile submitted. An admin will verify it.");
  });
}
async function addP(f) {
  D.P.push({
    id: Date.now(),
    n: f.n,
    a: D.me,
    c: +f.cat,
    pr: +f.pr,
    d: f.d,
    mat: f.mat,
    dim: f.dim,
    days: +f.days,
    custom: f.cu == "0",
    qty: +f.qty,
    pop: 0,
    ok: 0,
    img: await shrink(f.photo),
  });
  done("Listing sent for admin approval.");
}
function draft(el) {
  D.draft[el.name] = el.type == "checkbox" ? el.checked : el.value;
  save();
}
function ver(id, v) {
  art(id).ver = v;
  done(v == 1 ? "Artisan verified." : "Application rejected.");
}
function okP(id, v) {
  prod(id).ok = v;
  done(v == 1 ? "Listing approved." : "Listing hidden.");
}
function editP(f, id) {
  Object.assign(prod(id), { n: f.n, d: f.d });
  done("Listing updated.");
}
let F = { q: "", c: "", l: "", max: "", s: "", cu: false };
function grid() {
  let l = live().filter(
    (p) =>
      (p.n + art(p.a).n).toLowerCase().includes(F.q.toLowerCase()) &&
      (F.c === "" || p.c == F.c) &&
      (!F.l || art(p.a).loc == F.l) &&
      (!F.max || p.pr <= F.max) &&
      (!F.cu || p.custom),
  );
  if (F.s) l.sort((a, b) => (F.s == "new" ? b.id - a.id : b.pop - a.pop));
  $("grid").innerHTML =
    l.map(card).join("") || "<p>No products match. Try removing a filter.</p>";
}
function flt(k, v) {
  F[k] = v;
  grid();
}
const opts = (k, o) =>
  `<select aria-label="${k}" onchange="flt('${k}',this.value)">${o.map(([v, x]) => `<option value="${esc(v)}" ${F[k] == v ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>`;
const INFO = {
  about: [
    "About",
    "KALAST connects buyers with the people who make handmade goods. It is designed to work alongside the Doorstep Artisan Kit and Mobile Guild model, with communities sharing materials, packaging and fulfilment.",
  ],
  contact: [
    "Contact",
    "This is a demonstration. Add your team’s real helpline and email here before launch.",
  ],
  faq: [
    "FAQs",
    "Is payment taken here? No. You send an enquiry and agree a price first. Who replies? The artisan; in this demo you play that role. What does the artisan pay? A small flat fee per accepted order.",
  ],
  privacy: [
    "Privacy",
    "Data entered in this demo stays in this browser. A phone number is shown only if the artisan consents.",
  ],
  terms: [
    "Terms",
    "Demonstration only. No sale, payment or delivery takes place.",
  ],
};
const V = {
  home: () => `<section class="hero"><img src="${D.hero || HERO}" alt="Brass jars, painted plates and a woven throw on a wooden bench">${D.hero ? "" : '<small class="m">Reference photo: artisoul.store</small>'}<h1>${t("Tradition, made to be discovered.", "परंपरा, जिसे आप खोज सकें।")}</h1><p>${t("Discover authentic handmade products, meet their makers and connect directly with artisans.", "हस्तनिर्मित सामान खोजें, बनाने वालों से मिलें और सीधे बात करें।")}</p><div class="row"><a class="btn p" href="#shop">${t("Explore handmade creations", "रचनाएँ देखें")}</a><a class="btn" href="#join">${t("Become an artisan", "कारीगर बनें")}</a></div></section>
<div class="row">${CATS.map((c, i) => `<button onclick="F.c='${i}';location.hash='shop'">${c}</button>`).join("")}</div>
<h2>Featured collection: festive light</h2><div class="g">${live()
    .filter((p) => p.c == 1)
    .slice(0, 3)
    .map(card)
    .join("")}</div><h2>Trending</h2><div class="g">${live()
    .sort((a, b) => b.pop - a.pop)
    .slice(0, 4)
    .map(card)
    .join("")}</div>
<h2>${t("Meet the makers", "कारीगरों से मिलिए")}</h2><div class="g">${D.A.filter(
    (a) => a.ver == 1,
  )
    .slice(0, 4)
    .map(maker)
    .join("")}</div>
<h2>How KALAST works</h2><ol><li>Find a piece and read about its maker.</li><li>Send an enquiry or customisation request.</li><li>The artisan accepts or quotes a price.</li><li>You agree, and follow the order to delivery.</li></ol>
<div class="c"><h2>A fee you can see</h2><p>On an ₹800 product: platform fee ${rs(D.fee)}, artisan receives ${rs(800 - D.fee)} before any other applicable costs.</p></div>
<h2>What buyers might say</h2><div class="c">“I knew who was making my lamp and could ask for a longer cord.”<br><span class="m">Demonstration testimonial, not a real customer</span></div>`,
  shop: () =>
    `<h1>${t("Handmade creations", "हस्तनिर्मित रचनाएँ")}</h1><div class="row"><input aria-label="Search" placeholder="Search product or artisan" value="${esc(F.q)}" oninput="flt('q',this.value)">${opts("c", [["", "All categories"], ...CATS.map((c, i) => [i, c])])}${opts(
      "l",
      [["", "All places"], ...new Set(D.A.map((a) => a.loc))].map((x) =>
        Array.isArray(x) ? x : [x, x],
      ),
    )}${opts("max", [
      ["", "Any price"],
      ["500", "Up to ₹500"],
      ["1000", "Up to ₹1,000"],
      ["2000", "Up to ₹2,000"],
    ])}${opts("s", [
      ["", "Featured"],
      ["new", "New arrivals"],
      ["pop", "Popular"],
    ])}<button onclick="F.cu=!F.cu;render()" aria-pressed="${F.cu}">${F.cu ? "✓ " : ""}Customisable</button></div><div class="g" id="grid"></div>`,
  p: (id) => {
    let p = prod(id);
    if (!p) return V.shop();
    let a = art(p.a),
      msg = encodeURIComponent(
        "Namaste, I saw " + p.n + " on KALAST. Is it available?",
      );
    return `<div class="g two"><div><div id="main">${pic(p)}</div><span class="m">${p.img ? "Photo from artisan" : "Drawing shown until a photo is added"}</span></div><div><h1>${esc(p.n)}</h1><h2>${rs(p.pr)}</h2><p>${esc(p.d)}</p><p>Material: ${esc(p.mat)}<br>Size: ${esc(p.dim)}<br>Making time: about ${p.days} days<br>Customisation: ${p.custom ? "colour and size on request" : "not offered"}<br>${p.qty > 0 ? p.qty + " available" : "Made to order"}</p><div class="row">${a.phone ? `<a class="btn p" target="_blank" rel="noopener" href="https://wa.me/${a.phone.length == 10 ? "91" : ""}${a.phone}?text=${msg}">WhatsApp ${esc(a.n)}</a>` : `<button class="p" onclick="$('ask').scrollIntoView();toast('No number shared. Use this form to reach the artisan.')">Contact artisan</button>`}<button onclick="$('ask').scrollIntoView()">Request an order</button>${p.custom ? `<button onclick="$('ask').scrollIntoView();$('ask').querySelector('textarea').value='Customisation: '">Request customisation</button>` : ""}</div></div></div>
<div class="c">${av(a)}<h2>${t("The hands behind the art", "कला के पीछे के हाथ")}</h2><a href="#a-${a.id}">${esc(a.n)}, ${esc(a.loc)}</a><p>${esc(a.story)}</p></div><h2 id="ask">Send your request</h2>${form("enquire", inp("buyer", "Your name") + inp("contact", "Phone or email") + inp("city", "Delivery city and PIN") + inp("q", "Quantity", "number", 'required value="1"') + area("note", "Your question, delivery date or customisation") + file + '<input name="web" tabindex="-1" autocomplete="off" hidden>', "Send enquiry", p.id)}<h2>More by ${esc(a.n)}</h2><div class="g">${
      live()
        .filter((x) => x.a == a.id && x.id != p.id)
        .map(card)
        .join("") || "<p>No other pieces yet.</p>"
    }</div>`;
  },
  a: (id) => {
    let a = art(id);
    return `${av(a)}<h1>${esc(a.n)}</h1><p>${esc(a.sk)}, ${esc(a.loc)}. ${a.yr} years of experience. ${a.custom ? "Takes custom orders." : ""} <span class="m">Demonstration storefront</span></p><h2>${t("The hands behind the art", "कला के पीछे के हाथ")}</h2><p>${esc(a.story)}</p><div class="g">${
      live()
        .filter((p) => p.a == a.id)
        .map(card)
        .join("") || "<p>No approved products yet.</p>"
    }</div><p>To contact ${esc(a.n)}, open a product and send a request.</p><h3>Report a concern</h3>${form("report", area("m", "What happened?"), "Send report", a.id)}`;
  },
  bulk: () =>
    `<h1>Bulk and institutional orders</h1><p>For corporate gifting, boutiques, events, hotels and institutions. Artisans and clusters can quote.</p>${form("bulk", inp("buyer", "Name and organisation") + inp("contact", "Phone or email") + inp("city", "Delivery city") + sel("cat", "Category", CATS) + inp("q", "Quantity", "number") + area("note", "Requirements, budget and date"), "Send requirement")}`,
  requests: () =>
    `<h1>My requests</h1><div class="g two">${
      D.O.filter((o) => o.mine)
        .map((o) => ocard(o, "cus"))
        .join("") ||
      '<p>No requests yet. <a href="#shop">Explore creations</a>.</p>'
    }</div>`,
  track: () => {
    let o = D.O.find((o) => o.id == F.t);
    return `<h1>${t("Track your order", "अपना ऑर्डर देखें")}</h1><p>Demo: try KL-1007 with demo@example.com</p>${form("lookup", inp("n", "Order number") + inp("c", "Phone or email used"), "Track order")}${o ? ocard(o, "cus") : ""}`;
  },
  artisans: () =>
    `<h1>${t("Our artisans", "हमारे कारीगर")}</h1><div class="g">${D.A.filter(
      (a) => a.ver == 1,
    )
      .map(maker)
      .join("")}</div>`,
  join: () =>
    `<h1>${t("Join as an artisan", "कारीगर के रूप में जुड़ें")}</h1><p>A volunteer can fill this in with you. Your answers save as you type (add the photo last).</p><div onchange="draft(event.target)">${form(
      "apply",
      [
        ["n", "1. Your name", "आपका नाम"],
        ["loc", "2. Village or city", "गाँव या शहर"],
        ["pl", "Preferred language", "पसंद की भाषा"],
        ["sk", "3. Your craft and skills", "आपका हुनर"],
        ["yr", "4. Years of experience", "अनुभव (साल)"],
        ["story", "Your story and product details", "आपकी कहानी और सामान"],
        ["pn", "5. Product name", "सामान का नाम"],
        ["pr", "6. Price (₹)", "कीमत (₹)"],
        ["phone", "7. WhatsApp number", "व्हाट्सऐप नंबर"],
      ]
        .map(([n, e, h]) =>
          inp(
            n,
            t(e, h),
            n == "yr" || n == "pr" ? "number" : n == "phone" ? "tel" : "text",
            (n == "phone" ? "" : "required ") + `value="${esc(D.draft[n])}"`,
          ),
        )
        .join("") +
        sel("cat", "Category", CATS) +
        file +
        `<label><input type="checkbox" name="share" style="display:inline;width:auto;min-height:0"> ${t("Show my number to buyers", "खरीदारों को मेरा नंबर दिखाएँ")}</label><label><input type="checkbox" name="ok" style="display:inline;width:auto;min-height:0"> ${t("8. I agree to publish my profile and products", "8. मैं प्रोफ़ाइल प्रकाशित करने की सहमति देता/देती हूँ")}</label>`,
      t("Submit profile", "प्रोफ़ाइल भेजें"),
    )}</div>`,
  studio: () => {
    let me = art(D.me),
      mine = D.O.filter((o) =>
        o.p ? prod(o.p).a == D.me : o.bulk && (!o.by || o.by == D.me),
      ),
      won = mine.filter((o) => o.s >= 3 && o.s < 9),
      sum = (k) => won.reduce((s, o) => s + (o[k] || 0), 0);
    return `<h1>${t("Namaste", "नमस्ते")}, ${esc(me.n)}</h1><label>Demo: view as artisan<select onchange="D.me=+this.value;done('Switched artisan')">${D.A.map((a) => `<option value="${a.id}" ${a.id == D.me ? "selected" : ""}>${esc(a.n)}</option>`).join("")}</select></label><button class="p" onclick="$('add').scrollIntoView()">${t("Add new product", "नया सामान जोड़ें")}</button>
<div class="g">${[
      [t("Enquiries", "पूछताछ"), mine.length],
      [t("Waiting for you", "जवाब बाकी"), mine.filter((o) => o.s < 2).length],
      [t("Active orders", "चालू ऑर्डर"), won.filter((o) => o.s < 8).length],
      [t("Completed", "पूरे हुए"), mine.filter((o) => o.s == 8).length],
      [
        t("Products", "सामान"),
        D.P.filter((p) => p.a == D.me && p.ok < 2).length,
      ],
      [t("Sales recorded", "दर्ज बिक्री"), rs(sum("price"))],
    ]
      .map(([l, n]) => `<div class="c">${l}<h2>${n}</h2></div>`)
      .join("")}</div>
<h2>${t("Orders and enquiries", "ऑर्डर और पूछताछ")}</h2><div class="g two">${
      mine
        .slice()
        .reverse()
        .map((o) => ocard(o, "art"))
        .join("") || "<p>No enquiries yet. Add a product to get started.</p>"
    }</div>
<h2>${t("Earnings", "कमाई")}</h2><div class="c">Product price ${rs(sum("price"))}<br>Delivery charged ${rs(sum("del"))}<br>Platform fee −${rs(sum("fee"))}<br>Other deductions: none recorded<h3>Artisan amount ${rs(sum("price") + sum("del") - sum("fee"))}</h3><span class="m">From accepted orders, before material and courier costs. Not money received. Example: ₹800 − ${rs(D.fee)} = ${rs(800 - D.fee)}.</span></div>
<h2 id="add">${t("Add new product", "नया सामान जोड़ें")}</h2><p>Tip: tap the microphone on your phone keyboard to speak the description.</p>${form("addP", inp("n", "Product name") + sel("cat", "Category", CATS) + file + area("d", "Description") + inp("pr", "Price (₹)", "number") + inp("mat", "Material") + inp("dim", "Dimensions") + inp("days", "Days to make", "number") + sel("cu", "Customisation", ["Yes", "No"]) + inp("qty", "Quantity available", "number", 'required value="1"'), t("Save product", "सामान सहेजें"))}`;
  },
  admin: () => {
    let won = D.O.filter((o) => o.s >= 3 && o.s < 9),
      real = D.P.filter((p) => p.ok < 2);
    return `<h1>Community manager</h1><div class="g">${[
      ["Artisans", D.A.length],
      ["Verified", D.A.filter((a) => a.ver == 1).length],
      ["Pending", D.A.filter((a) => !a.ver).length],
      ["Products", real.length],
      ["Active enquiries", D.O.filter((o) => o.s < 3).length],
      ["Orders", D.O.filter((o) => o.s >= 3 && o.s < 9).length],
      ["Completed", D.O.filter((o) => o.s == 8).length],
      ["Order value (unpaid demo)", rs(won.reduce((s, o) => s + o.price, 0))],
      ["Platform fees recorded", rs(won.reduce((s, o) => s + o.fee, 0))],
    ]
      .map(([l, n]) => `<div class="c">${l}<h2>${n}</h2></div>`)
      .join("")}</div>
<label>Platform fee per accepted order (₹)<input type="number" min="0" value="${D.fee}" onchange="D.fee=Math.max(0,+this.value);done('Fee updated for new orders.')"></label>
<h2>Home banner photo</h2><label>Use a wide photo you have the right to use<input type="file" accept="image/*" onchange="setHero(this.files[0])"></label><h2>Product photos</h2><p>Tap a product to add its real photo.</p><div class="g">${real.map((p) => `<label class="c">${pic(p)}${esc(p.n)}<input type="file" accept="image/*" onchange="setPhoto(${p.id},this.files[0])"></label>`).join("")}</div>
<h2>Applications</h2><div class="g">${
      D.A.filter((a) => !a.ver)
        .map(
          (a) =>
            `<div class="c"><b>${esc(a.n)}</b><br>${esc(a.sk)}, ${esc(a.loc)}, ${a.yr} years<p>${esc(a.story)}</p><p class="m">Check identity and craft in person before verifying.</p><button class="p" onclick="ver(${a.id},1)">Verify</button> <button onclick="ver(${a.id},-1)">Reject</button></div>`,
        )
        .join("") || "<p>No pending applications.</p>"
    }</div>
<h2>Listings</h2>${real.map((p) => `<details class="c"><summary>${esc(p.n)}: ${p.ok == 1 ? "Approved" : p.ok ? "Hidden" : "Pending"} (${esc(art(p.a).n)})</summary><button onclick="okP(${p.id},1)">Approve</button> <button onclick="okP(${p.id},-1)">Reject</button>${form("editP", inp("n", "Name", "text", `required value="${esc(p.n)}"`) + `<label>Description<textarea name="d" required>${esc(p.d)}</textarea></label>`, "Save changes", p.id)}</details>`).join("")}
<h2>Complaints</h2>${D.R.map((r, i) => `<div class="c">${esc(art(r.a).n)}: ${esc(r.m)} <button onclick="D.R.splice(${i},1);done('Resolved')">Resolve</button> <button onclick="ver(${r.a},-1)">Suspend artisan</button></div>`).join("") || "<p>No open complaints.</p>"}
<h2>Artisan activity and orders</h2>${D.A.map(
      (a) =>
        `<div>${esc(a.n)}: ${
          D.O.filter((o) => o.p && prod(o.p).a == a.id)
            .map((o) => ST[o.s])
            .join(", ") || "no activity"
        }</div>`,
    ).join("")}
<h2>Export</h2><button onclick="$('x').hidden=false;$('x').value=JSON.stringify({products:real.map(p=>({...p,img:undefined})),orders:D.O.map(o=>({id:o.id,product:o.p,qty:o.q,status:ST[o.s],value:o.price}))});$('x').select()">Show export data to copy</button><textarea id="x" hidden style="width:100%;height:160px"></textarea>`;
  },
  info: (k) => `<h1>${INFO[k][0]}</h1><p>${INFO[k][1]}</p>`,
};
window.real = [];
function report(f, id) {
  D.R.push({ a: id, m: f.m });
  done("Report sent to the community manager.");
}
function setRole(r) {
  D.role = r;
  save();
  location.hash = { artisan: "studio", admin: "admin", customer: "home" }[r];
  render();
}
function render() {
  let [r, id] = (location.hash.slice(1) || "home").split("-");
  if (r == "ask") return;
  if (!V[r] && !INFO[r]) r = "home";
  if (
    (r == "studio" && D.role != "artisan") ||
    (r == "admin" && D.role != "admin")
  )
    r = "home";
  window.real = D.P.filter((p) => p.ok < 2);
  $("nav").innerHTML =
    `<b>KALAST<small>${t("India's artisan marketplace", "भारत का कारीगर बाज़ार")}</small></b><a href="#home">${t("Home", "होम")}</a><a href="#shop">${t("Shop", "खरीदें")}</a><a href="#artisans">${t("Our artisans", "हमारे कारीगर")}</a><a href="#bulk">${t("Bulk", "थोक")}</a><a href="#track">${t("Track order", "ऑर्डर ट्रैक")}</a>${D.role == "customer" ? `<a href="#requests">${t("My requests", "मेरे अनुरोध")}</a>` : D.role == "artisan" ? `<a href="#studio">${t("My dashboard", "मेरा डैशबोर्ड")}</a>` : '<a href="#admin">Admin</a>'}<select aria-label="Demo role" onchange="setRole(this.value)">${["customer", "artisan", "admin"].map((x) => `<option value="${x}" ${x == D.role ? "selected" : ""}>Demo: ${x}</option>`).join("")}</select><button onclick="D.lang=D.lang=='en'?'hi':'en';save();render()">${D.lang == "en" ? "हिन्दी" : "English"}</button>`;
  document.documentElement.lang = D.lang;
  $("bar").innerHTML =
    `${t("Talk to the maker before you order.", "ऑर्डर से पहले कारीगर से बात करें।")} <a href="#shop">${t("Shop now", "अभी खरीदें")}</a>`;
  $("app").innerHTML = INFO[r] ? V.info(r) : V[r](id);
  if (r == "shop") grid();
  $("foot").innerHTML = `<hr>${Object.keys(INFO)
    .map((k) => `<a href="#${k}">${INFO[k][0]}</a>`)
    .join(
      " &nbsp; ",
    )}<p>Meet the maker. Own the story. Support the craft.<br>Demonstration: all people, reviews and transactions are fictional. No payments are taken.</p>`;
}
onhashchange = () => {
  render();
  scrollTo(0, 0);
};
render();
