(() => {
  const tab = document.currentScript.dataset.tab;
  if (window !== parent) {
    document.documentElement.style.overflowY = "hidden";
    document.body.style.overflowY = "hidden";
  }

  function sendHeight() {
    const height = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
      document.documentElement.offsetHeight,
      document.body.offsetHeight
    );
    parent.postMessage({ type: "tab-height", tab, height }, "*");
  }

  window.addEventListener("load", sendHeight);
  window.addEventListener("resize", sendHeight);
  if ("ResizeObserver" in window) {
    new ResizeObserver(sendHeight).observe(document.documentElement);
  }
  window.addEventListener("message", event => {
    if (event.data?.type === "resize-chart" && tab === "runs" && window.Plotly) {
      requestAnimationFrame(() => Plotly.Plots.resize("runs-3d-chart"));
    }
  });
  sendHeight();
})();
