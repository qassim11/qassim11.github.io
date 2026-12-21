const tabs = [
  { name: "optimizer", tab: "tabOptimizer", panel: "optimizerTab" },
  { name: "si", tab: "tabSI", panel: "siTab" },
  { name: "cucl", tab: "tabCuCl", panel: "cuclTab" },
  { name: "biomass", tab: "tabBiomass", panel: "biomassTab" }
];

function selectTab(selected) {
  const current = tabs.find(item => item.name === selected) || tabs[0];
  for (const item of tabs) {
    const active = item.name === current.name;
    document.getElementById(item.panel).hidden = !active;
    document.getElementById(item.tab).classList.toggle("active", active);
    document.getElementById(item.tab).setAttribute("aria-selected", String(active));
  }
  history.replaceState(null, "", `#${current.name}`);
  const frame = document.querySelector(`#${current.panel} iframe`);
  if (frame) {
    frame.contentWindow?.postMessage({ type: "resize-chart" }, "*");
  }
}

for (const item of tabs) {
  document.getElementById(item.tab).addEventListener("click", () => selectTab(item.name));
}

window.addEventListener("message", event => {
  if (!event.data || event.data.type !== "tab-height") return;
  const item = tabs.find(tab => tab.name === event.data.tab);
  if (!item) return;
  const frame = document.querySelector(`#${item.panel} iframe`);
  if (frame) frame.style.height = `${Math.max(720, event.data.height)}px`;
});

const hash = location.hash.slice(1);
selectTab(tabs.some(item => item.name === hash) ? hash : "optimizer");
