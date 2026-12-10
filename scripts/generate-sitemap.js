const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const source = fs.readFileSync(path.join(root, "index.html"), "utf8");
const teacherSource = fs.readFileSync(path.join(root, "teacher.html"), "utf8");
const baseUrl = (process.env.URL || process.env.DEPLOY_PRIME_URL || "https://YOUR-PRODUCTION-DOMAIN").replace(/\/$/, "");
const routes = [
  { path: "/", title: "Next Step Learning | Grades 7–12 Learning Studio", description: "Explore grades 7–12 math, reading, writing, and science with clear explanations, worked examples, and supportive practice." },
  { path: "/learn", title: "Learning Library | Next Step Learning", description: "Explore sample grades 7–12 lessons in math, reading, writing, science, social studies, and learning strategies." },
  { path: "/teacher", title: "Teacher Dashboard | Next Step Learning", description: "Explore sample lesson assignments, classroom activity, small-group planning, and printable resources for grades 7–12 educators.", source: "teacher" }
];
const readyLessonPattern = /\{slug:"([^"]+)"[^}]*ready:true/g;
for (const match of source.matchAll(readyLessonPattern)) {
  const slug = match[1];
  const details = slug === "solving-two-step-equations"
    ? { title: "Solving Two-Step Equations | Next Step Learning", description: "Practice solving two-step equations with balanced steps, a worked example, and supportive math questions." }
    : slug === "finding-the-main-idea"
      ? { title: "Finding the Main Idea | Next Step Learning", description: "Learn to find the main idea, distinguish topics from details, and practice with an original informational passage." }
      : { title: slug.replace(/-/g, " ") + " | Next Step Learning", description: "Explore this interactive grades 7–12 learning lesson with clear explanations and practice." };
  routes.push({ path: "/learn/" + slug, ...details });
}
function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
for (const route of routes) {
  const destination = route.path === "/teacher" ? path.join(root, "teacher.html") : route.path === "/" ? path.join(root, "index.html") : path.join(root, route.path.slice(1), "index.html");
  if (route.path !== "/" && route.path !== "/teacher") fs.mkdirSync(path.dirname(destination), { recursive: true });
  let page = route.source === "teacher" ? teacherSource : source;
  page = page.replace(/<title>[^<]*<\/title>/, "<title>" + escapeXml(route.title) + "</title>");
  page = page.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + escapeXml(route.description) + '">');
  page = page.replace(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + baseUrl + (route.path === "/" ? "/" : route.path) + '">');
  page = page.replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + escapeXml(route.title) + '">');
  page = page.replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + escapeXml(route.description) + '">');
  page = page.replace(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + baseUrl + (route.path === "/" ? "/" : route.path) + '">');
  page = page.replace(/<meta property="og:image" content="[^"]*">/, '<meta property="og:image" content="' + baseUrl + '/og-next-step-learning.svg">');
  page = page.replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + escapeXml(route.title) + '">');
  page = page.replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + escapeXml(route.description) + '">');
  page = page.replace(/<meta name="twitter:image" content="[^"]*">/, '<meta name="twitter:image" content="' + baseUrl + '/og-next-step-learning.svg">');
  fs.writeFileSync(destination, page);
}
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.map(route => '  <url><loc>' + escapeXml(baseUrl + route.path) + '</loc></url>').join("\n") +
  '\n</urlset>\n';
fs.writeFileSync(path.join(root, "sitemap.xml"), xml);
const robots = 'User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nDisallow: /internal/\n\nSitemap: ' + baseUrl + '/sitemap.xml\n';
fs.writeFileSync(path.join(root, "robots.txt"), robots);
console.log("Generated " + routes.length + " public route entries and sitemap for " + baseUrl);
