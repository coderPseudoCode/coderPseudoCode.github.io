const techStack = [
  {
    name: "C# & .NET / ASP.NET Core",
    category: "backend",
    detail: "Enterprise APIs, banking workflows & modular services",
  },
  {
    name: "API & Systems Integration",
    category: "backend",
    detail: "Core banking, payment gateways & interoperability",
  },
  {
    name: "Laravel (PHP)",
    category: "backend",
    detail: "Web platforms & institutional backend services",
  },
  {
    name: "TypeScript & JavaScript",
    category: "frontend",
    detail: "Type-safe full-stack web application engineering",
  },
  {
    name: "Next.js & React.js",
    category: "frontend",
    detail: "Modern web interfaces & analytical dashboards",
  },
  {
    name: "Flutter & Dart",
    category: "frontend",
    detail: "Cross-platform mobile applications",
  },
  {
    name: "Microsoft SQL Server",
    category: "data",
    detail: "Database architecture, tuning & SQL reporting",
  },
  {
    name: "MySQL & Drizzle ORM",
    category: "data",
    detail: "Relational schema design & type-safe data access",
  },
  {
    name: "ODK, Kobo & SurveyCTO",
    category: "data",
    detail: "Digital survey systems & data pipelines",
  },
  {
    name: "GIS & Geospatial Data",
    category: "data",
    detail: "Spatial dataset integration & farm/asset mapping",
  },
  {
    name: "Linux & Windows Servers",
    category: "cloud",
    detail: "Hybrid cloud & on-premises server administration",
  },
  {
    name: "CI/CD, Networking & Security",
    category: "cloud",
    detail: "Deployment automation, monitoring & access controls",
  },
];

function renderStack(filter = "all") {
  const grid = document.getElementById("stack-grid");
  const filtered =
    filter === "all"
      ? techStack
      : techStack.filter((item) => item.category === filter);
  const badgeLabels = {
    backend: "Backend",
    frontend: "Frontend/Mobile",
    data: "Data & GIS",
    cloud: "Cloud & Ops",
  };

  grid.innerHTML = filtered
    .map(
      (item) => `
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 p-4 hover:border-sky-500/40 transition-colors space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] px-2 py-0.5 rounded bg-sky-500/10 text-sky-600 dark:text-sky-400">${badgeLabels[item.category]}</span>
          </div>
          <h3 class="font-semibold text-sm text-slate-900 dark:text-white">${item.name}</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${item.detail}</p>
        </div>
      `,
    )
    .join("");
}
