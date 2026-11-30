// ===== Navbar + Footer + Lightbox ใช้ร่วมกันทุกหน้า =====
// ตั้งค่าข้อมูลส่วนตัวที่นี่ที่เดียว (แก้ครั้งเดียว เปลี่ยนทุกหน้า)
const SITE = { name: "ณัฐกานต์ ใจดี", short: "ณัฐกานต์", school: "โรงเรียนสาธิตวิทยา", email: "nattakan@example.com" };
const PAGES = [["index.html","หน้าแรก"],["about.html","ประวัติส่วนตัว"],["projects.html","ผลงาน"],["activities.html","กิจกรรมและเกียรติบัตร"],["contact.html","ติดต่อ"]];
const current = document.body.dataset.page;

const links = (cls) => PAGES.map(([h,t]) => {
  const on = h === current;
  return `<a href="${h}" ${on ? 'aria-current="page"' : ''} class="${cls} ${on ? 'bg-sky-500 text-white' : 'text-slate-600 hover:bg-sky-100'} rounded-full px-4 py-2 text-sm font-medium transition">${t}</a>`;
}).join("");

document.getElementById("nav").innerHTML = `
<header class="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-sky-100">
  <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
    <a href="index.html" class="font-bold text-sky-600 text-lg">${SITE.short} <span class="text-slate-400 font-normal text-sm">Portfolio</span></a>
    <nav class="hidden md:flex gap-1">${links("")}</nav>
    <button id="menuBtn" class="md:hidden p-2 rounded-lg hover:bg-sky-100" aria-label="เปิดเมนู">☰</button>
  </div>
  <nav id="mobileMenu" class="hidden md:hidden px-4 pb-3 flex-col gap-1">${links("block")}</nav>
</header>`;
document.getElementById("menuBtn").onclick = () => document.getElementById("mobileMenu").classList.toggle("hidden");

document.getElementById("footer").innerHTML = `
<footer class="mt-20 bg-sky-900 text-sky-100">
  <div class="max-w-6xl mx-auto px-4 py-10 grid gap-6 md:grid-cols-3 text-sm">
    <div><p class="font-bold text-white text-lg">${SITE.name}</p><p class="mt-1">${SITE.school}</p><p>Student Portfolio · TCAS</p></div>
    <div class="flex flex-col gap-1">${PAGES.map(([h,t]) => `<a href="${h}" class="hover:text-white">${t}</a>`).join("")}</div>
    <div><p>${SITE.email}</p><p class="mt-6 text-sky-300">© ${new Date().getFullYear()} ${SITE.name}</p></div>
  </div>
</footer>`;

// Lightbox: ใส่ class="zoomable" ที่รูปใดก็ได้ แล้วคลิกเพื่อขยาย
const lb = document.createElement("div");
lb.id = "lightbox";
lb.className = "hidden fixed inset-0 z-50 bg-black/85 items-center justify-center p-4";
lb.innerHTML = `<button class="absolute top-4 right-5 text-white text-4xl leading-none" aria-label="ปิด">&times;</button><img class="max-h-[90vh] max-w-full rounded-lg object-contain" alt="">`;
document.body.appendChild(lb);
const closeLb = () => { lb.classList.add("hidden"); lb.classList.remove("flex"); };
lb.onclick = closeLb;
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });
document.addEventListener("click", e => {
  const img = e.target.closest("img.zoomable");
  if (!img) return;
  lb.querySelector("img").src = img.dataset.full || img.src;
  lb.querySelector("img").alt = img.alt;
  lb.classList.remove("hidden"); lb.classList.add("flex");
});
