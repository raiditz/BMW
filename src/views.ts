import { img, models, services, offersUrl, type Model } from "./data";

export interface View { title: string; html: string }

const button = (href: string, label: string): string => `<a class="btn" href="${href}">${label}</a>`;
const panel = (m: Model): string => `<article class="model"><img src="${img(m.image)}" alt="BMW ${m.name}" loading="lazy"><div class="info"><div><h2>${m.name}</h2><p>${m.line}</p></div>${button(`/models/${m.slug}`, "Discover")}</div></article>`;
const offer = (): string => `<section class="offer"><img src="${img("5series-specialoffers:3to2", 1600)}" alt="BMW 5 Series"><div class="reveal"><h2>Yours from ₹29,999 a month*</h2><p>Finance offers across the BMW range.</p>${button(offersUrl, "View official offers")}</div></section>`;
const rows = (): string => `<section class="rows reveal">${services.map((s) => `<a href="${s.path}"><span>${s.title}</span><small>${s.text}</small></a>`).join("")}</section>`;
const heading = (title: string, extra = ""): string => `<div class="title"><h2>${title}</h2>${extra}</div>`;

function home(): string {
  const [lead, ...rest] = models;
  return `<section class="hero"><img id="heroImg" src="${img(lead.image)}" alt="BMW 7 Series Sedan"><div class="copy"><h1>${lead.name}</h1><p>${lead.line}</p>${button(`/models/${lead.slug}`, "Discover")}</div></section>
<p class="statement reveal">Built for the person who would rather drive than arrive.</p>
<section>${rest.map(panel).join("")}</section>${offer()}${rows()}`;
}

const list = (title: string, items: Model[]): View => ({ title, html: `<div class="page">${heading(title)}${items.map(panel).join("")}</div>` });

export function view(path: string): View {
  if (path === "/") return { title: "BMW India — design concept", html: home() };
  if (path === "/models") return list("Models", models);
  if (path === "/electric") return list("Electric", models.filter((m) => m.electric));
  if (path === "/offers") return { title: "Offers", html: `<div class="page">${offer()}</div>` };

  const model = models.find((m) => path === `/models/${m.slug}`);
  if (model) return { title: model.name, html: `<div class="page"><img class="shot" src="${img(model.image)}" alt="BMW ${model.name}">${heading(model.name, `<p>${model.line}</p>${button(model.official, "View on bmw.in")} ${button("/test-drive", "Test drive")}`)}</div>${rows()}` };

  const service = services.find((s) => s.path === path);
  if (service) return { title: service.title, html: `<div class="page">${heading(service.title, `<p>${service.text}.</p>${button(service.official, "Continue on bmw.in")}`)}</div>` };

  return { title: "Page not found", html: `<div class="page">${heading("Page not found", button("/", "Go to the home page"))}</div>` };
}
