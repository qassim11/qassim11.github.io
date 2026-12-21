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
}

tabOptimizer.addEventListener("click", () => selectTab("optimizer"));
tabRuns.addEventListener("click", () => selectTab("runs"));
selectTab(location.hash === "#runs" ? "runs" : "optimizer");
