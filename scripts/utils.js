function openDomainModal(id) {
  const domain = architectureDomains.find((d) => d.id === id);
  if (!domain) return;
  document.getElementById("modal-tag").textContent =
    `${domain.tag} • ${domain.organization}`;
  document.getElementById("modal-title").textContent = domain.title;
  document.getElementById("modal-summary").textContent = domain.summary;
  document.getElementById("modal-bullets").innerHTML = domain.deliverables
    .map(
      (b) =>
        `<li class="flex items-start gap-2"><span class="text-emerald-500 mt-0.5">✓</span><span>${b}</span></li>`,
    )
    .join("");
  document.getElementById("modal-tech").innerHTML = domain.stack
    .map(
      (t) =>
        `<span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${t}</span>`,
    )
    .join("");

  const modal = document.getElementById("domain-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeDomainModal() {
  const modal = document.getElementById("domain-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}
// Toast Helper
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-message").textContent = msg;
  toast.classList.remove("translate-y-20", "opacity-0");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("translate-y-20", "opacity-0");
  }, 2800);
}

// Copy Email (Fallback-safe for GitHub Pages & iFrames)
function copyEmail() {
  const email = "justalphasorie@gmail.com";
  const tempInput = document.createElement("input");
  tempInput.value = email;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand("copy");
    showToast("Copied justalphasorie@gmail.com to clipboard");
  } catch (err) {
    showToast("Email: justalphasorie@gmail.com");
  }
  document.body.removeChild(tempInput);
}

// Client-Side vCard (.vcf) Generator
function downloadVCard() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Kargbo;Alpha;Sorie;;",
    "FN:Alpha Sorie Kargbo",
    "ORG:Access Bank Sierra Leone",
    "TITLE:Software Engineer & Systems Architect",
    "EMAIL;TYPE=INTERNET:justalphasorie@gmail.com",
    "URL:https://github.com/coderPseudoCode",
    "ADR;TYPE=WORK:;;Freetown / Makeni;;;Sierra Leone",
    "NOTE:M.Sc. Computer Science (Njala University). .NET, C#, Next.js, TypeScript, SQL Server, Payment Gateways & Hybrid Cloud.",
    "END:VCARD",
  ].join("\n");

  const blob = new Blob([vcard], { type: "text/vcard" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Alpha_Sorie_Kargbo.vcf";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Downloaded Alpha_Sorie_Kargbo.vcf");
}
