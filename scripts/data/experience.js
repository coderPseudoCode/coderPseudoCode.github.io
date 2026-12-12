const experienceHistory = [
  {
    role: "Software Engineer",
    company: "Access Bank Sierra Leone",
    period: "10/2026 – Current",
    location: "Freetown, Sierra Leone",
    sector: "fintech",
    current: true,
    highlights: [
      "Developed and integrated secure banking applications, payment services, and enterprise APIs supporting interoperability between core banking systems and digital channels.",
      "Designed SQL Server solutions, improved platform reliability, and enhanced scalable production environments.",
    ],
  },
  {
    role: "ICT and Cloud Engineer",
    company: "PayOnlime",
    period: "10/2025 – 05/2026",
    location: "Freetown, Sierra Leone",
    sector: "fintech",
    current: false,
    highlights: [
      "Managed cloud and on-premises infrastructure supporting online payment services.",
      "Administered Linux and Windows servers, implemented security controls, monitored availability, and oversaw integrations between payment gateways, databases, and enterprise platforms.",
    ],
  },
  {
    role: "Consultant / Developer",
    company: "International Labour Organization (ILO)",
    period: "08/2025 – 12/2025",
    location: "Sierra Leone",
    sector: "govdev",
    current: false,
    highlights: [
      "Designed and integrated digital labour market systems, survey platforms, and dashboards.",
      "Facilitated data integration, reporting automation, and enterprise information management initiatives.",
    ],
  },
  {
    role: "Software Developer",
    company: "Access Bank Sierra Leone",
    period: "06/2025 – 10/2025",
    location: "Freetown, Sierra Leone",
    sector: "fintech",
    current: false,
    highlights: [
      "Developed and integrated modular banking workflows, secure payment services, API-driven processes, and SQL Server solutions, improving interoperability between banking platforms and digital channels.",
    ],
  },
  {
    role: "Software Developer",
    company: "Ernest Bai Koroma University of Science and Technology",
    period: "01/2023 – 12/2025",
    location: "Magburaka, Sierra Leone",
    sector: "enterprise",
    current: false,
    highlights: [
      "Developed web and mobile applications, managed databases, integrated academic information systems, and optimized platform performance while supporting interoperability across institutional services.",
    ],
  },
  {
    role: "Technical Lead",
    company: "Poultry Digitization Project",
    period: "04/2023 – 10/2023",
    location: "Sierra Leone",
    sector: "govdev",
    current: false,
    highlights: [
      "Developed digital registry and monitoring system for poultry enterprises.",
      "Integrated geospatial datasets for farm mapping and created dashboards to support agricultural decision-making.",
    ],
  },
  {
    role: "Software Developer",
    company: "Yestch Solution",
    period: "10/2022 – 10/2023",
    location: "Remote, Sierra Leone",
    sector: "enterprise",
    current: false,
    highlights: [
      "Directed programming and debugging of web-based applications, optimized design and business logic.",
    ],
  },
  {
    role: "Software Developer",
    company: "Next Step Technology Company Ltd",
    period: "10/2022 – 07/2023",
    location: "Freetown, Sierra Leone",
    sector: "enterprise",
    current: false,
    highlights: [
      "Developed applications, technical specifications, performance standards, and resolved customer problems.",
    ],
  },
  {
    role: "Project Support Officer",
    company: "Future in Our Hands",
    period: "07/2018 – 06/2021",
    location: "Makeni, Sierra Leone",
    sector: "govdev",
    current: false,
    highlights: [
      "Managed resources, documented milestones, conducted studies, and supported executive leadership in project delivery.",
    ],
  },
];

function renderTimeline(sector = "all") {
  const container = document.getElementById("timeline-container");
  const filtered =
    sector === "all"
      ? experienceHistory
      : experienceHistory.filter((exp) => exp.sector === sector);

  container.innerHTML = filtered
    .map(
      (exp) => `
        <div class="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 p-5 sm:p-6 shadow-sm">
          <span class="absolute -left-[33px] sm:-left-[41px] top-6 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-950 ${exp.current ? "bg-emerald-500 ring-4 ring-emerald-500/20" : "bg-sky-500"}"></span>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <div>
              <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">${exp.role}</h3>
              <p class="text-sm font-medium text-sky-600 dark:text-sky-400">${exp.company} <span class="text-slate-400 dark:text-slate-500">• ${exp.location}</span></p>
            </div>
            <span class="self-start sm:self-center font-mono text-xs px-3 py-1 rounded-lg ${exp.current ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}">
              ${exp.period}
            </span>
          </div>
          <ul class="space-y-1.5 mt-3 text-sm text-slate-600 dark:text-slate-300">
            ${exp.highlights.map((h) => `<li class="flex items-start gap-2"><span class="text-sky-500 mt-1">▹</span><span>${h}</span></li>`).join("")}
          </ul>
        </div>
      `,
    )
    .join("");
}
