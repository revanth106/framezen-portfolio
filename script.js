// Branded opening ident: remove it from the accessibility tree after its exit animation.
const motionIntro = document.getElementById("motion-intro");
if (motionIntro) {
  motionIntro.addEventListener("animationend", e => {
    if (e.animationName === "intro-exit") { motionIntro.remove(); }
  });
}

/* THE.FRAMEZEN site configuration — update these before publishing. */
const SITE_CONFIG = {
  instagramUrl: "https://www.instagram.com/the.framezen?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==",
  contactEmail: "hello@theframezen.com"
};

// Contact destinations
document.getElementById("instagram-link").href = SITE_CONFIG.instagramUrl;
document.getElementById("floating-instagram").href = SITE_CONFIG.instagramUrl;
document.getElementById("email-link").href = `mailto:${SITE_CONFIG.contactEmail}`;
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); }));

// Portfolio filters
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project-card");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(f => f.classList.remove("active")); btn.classList.add("active");
  const chosen = btn.dataset.filter;
  projects.forEach(card => card.classList.toggle("is-hidden", chosen !== "all" && !card.dataset.category.split(" ").includes(chosen)));
}));

// Portfolio cards open the supplied Instagram reference links in a new tab.

// Interactive before/after color-grade comparison.
const gradeSlider = document.getElementById("grade-slider");
const gradeDemo = document.getElementById("grade-demo");
if (gradeSlider && gradeDemo) {
  gradeSlider.addEventListener("input", () => gradeDemo.style.setProperty("--split", `${gradeSlider.value}%`));
}

// Inquiry form: prepare a project brief in the visitor’s email app.
document.getElementById("inquiry-form").addEventListener("submit", e => {
  e.preventDefault(); const form = new FormData(e.currentTarget);
  const details = [
    "Hello THE.FRAMEZEN, I’d like to discuss a project.",
    "Experience: 6 months",
    "Software: Adobe After Effects, Adobe Premiere Pro",
    `Project details: ${form.get("details") || "I’d like to discuss my idea."}`
  ].join("\\n");
  const status = document.getElementById("form-status");
  status.textContent = "Opening your email app with the project brief…";
  window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent("New project enquiry — THE.FRAMEZEN")}&body=${encodeURIComponent(details)}`;
});

// Scroll reveal and subtle cursor light
const revealItems = [...document.querySelectorAll(".reveal")];
revealItems.forEach((el, index) => el.style.setProperty("--reveal-delay", `${(index % 4) * 85}ms`));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
}), {threshold: .12, rootMargin: "0px 0px -35px 0px"});
revealItems.forEach(el => observer.observe(el));
const glow = document.querySelector(".cursor-glow");
if (window.matchMedia("(pointer:fine)").matches) window.addEventListener("pointermove", e => { glow.style.left = `${e.clientX}px`; glow.style.top = `${e.clientY}px`; });

// Three.js adds a subtle real-time particle field around the CSS 3D hero sculpture.
(function initThreeScene() {
  const host = document.querySelector(".hero-art");
  if (!host || !window.THREE || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7)); renderer.setSize(host.clientWidth, host.clientHeight);
  renderer.domElement.setAttribute("aria-hidden", "true"); renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.72";
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(48, host.clientWidth/host.clientHeight, .1, 100); camera.position.z = 8;
  const count = 260; const positions = new Float32Array(count*3);
  for(let i=0;i<count;i++){ const r=2.2+Math.random()*2.8, a=Math.random()*Math.PI*2, y=(Math.random()-.5)*5; positions[i*3]=Math.cos(a)*r; positions[i*3+1]=y; positions[i*3+2]=Math.sin(a)*r*.45; }
  const geometry = new THREE.BufferGeometry(); geometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
  const material = new THREE.PointsMaterial({color:0xa997ff,size:.018,transparent:true,opacity:.7,sizeAttenuation:true});
  const particles = new THREE.Points(geometry,material); scene.add(particles);
  let frame; const animate=()=>{frame=requestAnimationFrame(animate);particles.rotation.y+=.0009;particles.rotation.x=Math.sin(Date.now()*.0002)*.035;renderer.render(scene,camera);}; animate();
  const resize=()=>{const w=host.clientWidth,h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}; window.addEventListener("resize",resize);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(frame);else animate();});
})();
