const optimizerTab = document.getElementById("optimizerTab");
const runsTab = document.getElementById("runsTab");
const tabOptimizer = document.getElementById("tabOptimizer");
const tabRuns = document.getElementById("tabRuns");

function selectTab(selected) {
  const runsSelected = selected === "runs";
  optimizerTab.hidden = runsSelected;
  runsTab.hidden = !runsSelected;
  tabOptimizer.classList.toggle("active", !runsSelected);
  tabRuns.classList.toggle("active", runsSelected);
  tabOptimizer.setAttribute("aria-selected", String(!runsSelected));
  tabRuns.setAttribute("aria-selected", String(runsSelected));
  history.replaceState(null, "", runsSelected ? "#runs" : "#optimizer");
  if (runsSelected && window.Plotly) {
    requestAnimationFrame(() => Plotly.Plots.resize("runs-3d-chart"));
  }
  if (runsSelected) {
    requestAnimationFrame(() => {
      document.querySelector("#runsTab iframe")?.contentWindow.postMessage(
        { type: "resize-chart" },
        "*"
      );
    });
  }
}

tabOptimizer.addEventListener("click", () => selectTab("optimizer"));
tabRuns.addEventListener("click", () => selectTab("runs"));

window.addEventListener("message", event => {
  if (!event.data || event.data.type !== "tab-height") return;
  const frame = event.data.tab === "runs"
    ? document.querySelector("#runsTab iframe")
    : document.querySelector("#optimizerTab iframe");
  if (frame) frame.style.height = `${Math.max(720, event.data.height)}px`;
});

selectTab(location.hash === "#runs" ? "runs" : "optimizer");
