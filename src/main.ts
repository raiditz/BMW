import { view } from "./views";

const app = document.querySelector<HTMLElement>("#app")!;
const bar = document.querySelector<HTMLElement>("#top-bar")!;
const still = matchMedia("(prefers-reduced-motion: reduce)");
const links = `<a href="/models">Models</a><a href="/electric">Electric</a><a href="/offers">Offers</a>`;
bar.innerHTML = `<nav class="wide">${links}</nav><details><summary>Menu</summary><nav>${links}</nav></details><a class="word" href="/">BMW</a><a class="end" href="/test-drive">Test drive</a>`;

const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
}), { threshold: 0.2 });

const onScroll = (): void => {
  bar.classList.toggle("solid", scrollY > 40);
  const hero = document.querySelector<HTMLElement>("#heroImg");
  if (hero && !still.matches && scrollY < innerHeight) {
    hero.style.transform = `translateY(${scrollY * 0.3}px) scale(${1 + scrollY / 6000})`;
  }
};

function render(): void {
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const { title, html } = view(path);
  document.title = title;
  seen.disconnect();
  app.innerHTML = html;
  bar.querySelector("details")!.open = false;
  scrollTo({ top: 0, behavior: "instant" });
  app.querySelectorAll(".reveal, .model").forEach((el) => seen.observe(el));
  onScroll();
}

function go(): void {
  if (document.startViewTransition && !still.matches) document.startViewTransition(render);
  else render();
}

document.addEventListener("click", (event) => {
  const link = (event.target as Element).closest("a");
  const href = link?.getAttribute("href");
  if (!href?.startsWith("/") || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  history.pushState(null, "", href);
  go();
});
addEventListener("popstate", go);
addEventListener("scroll", onScroll, { passive: true });
document.documentElement.classList.add("js");
render();
