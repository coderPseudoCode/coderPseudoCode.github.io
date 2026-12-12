const architectureDomains = [
  {
    id: "banking-interop",
    tag: "FinTech & Core Banking",
    title: "Core Banking & Payment Interoperability",
    organization: "Access Bank Sierra Leone",
    summary:
      "Engineering secure, modular banking workflows and enterprise APIs that bridge core banking platforms with digital customer channels and payment services.",
    deliverables: [
      "Developed and integrated secure banking applications and API-driven payment workflows.",
      "Architected interoperability layers connecting core banking infrastructure with digital channels.",
      "Designed and tuned Microsoft SQL Server databases for high reliability and production scalability.",
    ],
    stack: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "SQL Server",
      "Enterprise APIs",
      "Payment Services",
    ],
  },
  {
    id: "hybrid-cloud-payments",
    tag: "Cloud & Infrastructure",
    title: "Hybrid Cloud & Payment Gateway Operations",
    organization: "PayOnlime",
    summary:
      "Managing hybrid cloud and on-premises infrastructure supporting high-availability online payment services, security hardening, and gateway integrations.",
    deliverables: [
      "Administered production Linux and Windows server environments supporting payment operations.",
      "Implemented security controls, availability monitoring, and infrastructure reliability standards.",
      "Managed end-to-end technical integrations between payment gateways, databases, and enterprise platforms.",
    ],
    stack: [
      "Linux Server",
      "Windows Server",
      "Hybrid Cloud",
      "Payment Gateways",
      "Cybersecurity",
      "Monitoring",
    ],
  },
  {
    id: "ilo-labour-systems",
    tag: "International Development",
    title: "Digital Labour Market & Survey Ecosystems",
    organization: "International Labour Organization (ILO)",
    summary:
      "Designing integrated labour market information systems, mobile survey pipelines, and automated analytical dashboards for institutional decision-making.",
    deliverables: [
      "Integrated digital labour market systems and field data collection platforms (ODK, Kobo, SurveyCTO).",
      "Built automated reporting workflows and enterprise data integration pipelines.",
      "Designed interactive dashboards to streamline labour market analysis and institutional reporting.",
    ],
    stack: [
      "ODK / Kobo / SurveyCTO",
      "SQL Reporting",
      "React Dashboards",
      "Data Integration",
      "Automation",
    ],
  },
  {
    id: "agritech-gis-edtech",
    tag: "GovTech, AgriTech & Higher Ed",
    title: "Geospatial Registries & Academic Platforms",
    organization: "Poultry Digitization Project & EBKUST",
    summary:
      "Delivering digital enterprise registries with GIS mapping for agricultural monitoring alongside integrated academic information systems.",
    deliverables: [
      "Technical Lead for a digital poultry enterprise registry integrating geospatial (GIS) farm mapping datasets and decision dashboards.",
      "Built web and mobile applications and integrated academic information systems across Ernest Bai Koroma University of Science and Technology (EBKUST).",
      "Optimized database structures and platform performance across institutional services.",
    ],
    stack: [
      "GIS Mapping",
      "React.js",
      "Next.js",
      "Flutter",
      "MySQL",
      "Laravel",
    ],
  },
];

function renderDomains() {
  const grid = document.getElementById("domains-grid");
  grid.innerHTML = architectureDomains
    .map(
      (domain) => `
        <article onclick="openDomainModal('${domain.id}')" tabindex="0" role="button" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openDomainModal('${domain.id}');}" class="group cursor-pointer rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 p-6 hover:border-sky-500/60 dark:hover:border-sky-400/60 transition-all shadow-sm hover:shadow-md flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-xs text-sky-600 dark:text-sky-400 font-medium">${domain.tag}</span>
              <span class="text-xs font-mono text-slate-400 group-hover:text-sky-500 transition-colors">Inspect &rarr;</span>
            </div>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">${domain.title}</h3>
            <p class="text-xs font-medium text-slate-500 dark:text-slate-400">${domain.organization}</p>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${domain.summary}</p>
          </div>
          <div class="flex flex-wrap gap-1.5 pt-2">
            ${domain.stack
              .slice(0, 4)
              .map(
                (tech) =>
                  `<span class="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${tech}</span>`,
              )
              .join("")}
          </div>
        </article>
      `,
    )
    .join("");
}
