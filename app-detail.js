(function () {
  const params = new URLSearchParams(window.location.search);
  const orderNo = params.get("order");
  const lineNo = params.get("line");
  const row = findLine(orderNo, lineNo);

  const title = document.getElementById("title");
  const reason = document.getElementById("reason-text");
  const other = document.getElementById("other-lines");
  const tabBar = document.getElementById("tab-bar");
  const tabBody = document.getElementById("tab-body");

  if (!row) {
    title.textContent = "未找到演示数据";
    reason.textContent = "请从列表页点击订单号，或检查链接参数。";
    return;
  }

  title.textContent = "延期明细 · " + row.orderNo + " 第 " + row.lineNo + " 行";
  reason.textContent = row.reason;

  if (row.order.otherUnfinished && row.order.otherUnfinished.length) {
    other.classList.remove("hidden");
    other.innerHTML =
      "<h3>本单其他未出完行</h3><ul>" +
      row.order.otherUnfinished
        .map((item) => "<li>行 " + item.行号 + " · " + item.物料 + " · 未出库差额 " + item.未出库差额 + "</li>")
        .join("") +
      "</ul>";
  }

  const tabs = row.order.tabs;
  const names = Object.keys(tabs);
  tabBar.innerHTML = names
    .map((name, index) =>
      '<button type="button" class="tab-btn' +
      (index === 0 ? " active" : "") +
      '" data-tab="' +
      name +
      '">' +
      name +
      "</button>"
    )
    .join("");

  tabBody.innerHTML = names
    .map((name, index) => {
      const data = tabs[name];
      let html = '<div class="tab-panel' + (index === 0 ? " active" : "") + '" data-panel="' + name + '">';
      if (name === "流程节点") {
        html += '<div class="flow">';
        data.forEach((step, i) => {
          const cls = i === data.length - 1 ? "flow-step current" : "flow-step done";
          html += '<div class="' + cls + '">' + step + "</div>";
        });
        html += "</div>";
      } else if (!data.length) {
        html += '<p style="color:#6b7280">暂无记录（演示）</p>';
      } else {
        const keys = Object.keys(data[0]);
        html += '<table class="mini-table"><thead><tr>' + keys.map((k) => "<th>" + k + "</th>").join("") + "</tr></thead><tbody>";
        data.forEach((line) => {
          html += "<tr>" + keys.map((k) => "<td>" + (line[k] ?? "") + "</td>").join("") + "</tr>";
        });
        html += "</tbody></table>";
      }
      html += "</div>";
      return html;
    })
    .join("");

  tabBar.addEventListener("click", (event) => {
    const btn = event.target.closest(".tab-btn");
    if (!btn) return;
    const tab = btn.dataset.tab;
    tabBar.querySelectorAll(".tab-btn").forEach((el) => el.classList.toggle("active", el === btn));
    tabBody.querySelectorAll(".tab-panel").forEach((el) => el.classList.toggle("active", el.dataset.panel === tab));
  });
})();