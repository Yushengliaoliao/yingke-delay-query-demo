(function () {
  const tbody = document.querySelector("#result-table tbody");
  const thead = document.querySelector("#result-table thead");
  const meta = document.getElementById("result-meta");

  thead.innerHTML = "<tr>" + LIST_COLUMNS.map((c) => "<th>" + c + "</th>").join("") + "</tr>";

  function normSpec(text) {
    return String(text || "").replace(/[×xX]/g, "*");
  }

  function matchRow(row) {
    const order = document.getElementById("f-order").value.trim();
    const customer = document.getElementById("f-customer").value.trim().toLowerCase();
    const start = document.getElementById("f-start").value;
    const end = document.getElementById("f-end").value;
    const materials = document
      .getElementById("f-materials")
      .value.split(/[\s,，\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const spec = normSpec(document.getElementById("f-spec").value.trim());
    const overdueOnly = document.getElementById("f-overdue").checked;

    if (order && row.orderNo !== order) return false;
    if (customer && !row.customer.toLowerCase().includes(customer)) return false;
    if (start && row.deliveryDate < start) return false;
    if (end && row.deliveryDate > end) return false;
    if (materials.length && !materials.includes(row.materialCode)) return false;
    if (spec && !normSpec(row.productSpec).includes(spec)) return false;
    if (overdueOnly) {
      if (!row.showDefault && row.shortfall === "—") return false;
      if (row.shortfall === "—" || row.shortfall === 0) return false;
      if (row.overdueDays === "" || row.overdueDays < 0) return false;
    }
    return true;
  }

  function render(rows) {
    tbody.innerHTML = rows
      .map((row) => {
        const link =
          '<a class="order-link" href="detail.html?order=' +
          encodeURIComponent(row.orderNo) +
          "&line=" +
          row.lineNo +
          '">' +
          row.orderNo +
          "</a>";
        const stage = row.mainStage
          ? '<span class="tag stage">' + row.mainStage + "</span>"
          : "";
        const stockTag =
          row.stockOk === "满足"
            ? '<span class="tag ok">' + row.stockOk + "</span>"
            : row.stockOk === "不满足"
              ? '<span class="tag bad">' + row.stockOk + "</span>"
              : row.stockOk;
        return (
          "<tr><td>" +
          link +
          "</td><td>" +
          row.customer +
          "</td><td>" +
          row.customerPo +
          "</td><td>" +
          row.orderDate +
          "</td><td>" +
          row.deliveryDate +
          "</td><td>" +
          row.lineNo +
          "</td><td>" +
          row.materialCode +
          "</td><td>" +
          row.productName +
          "</td><td>" +
          row.productSpec +
          "</td><td>" +
          row.ph +
          "</td><td>" +
          row.qty +
          "</td><td>" +
          row.shipped +
          "</td><td>" +
          (row.overdueDays === "" ? "" : row.overdueDays) +
          "</td><td>" +
          row.shortfall +
          "</td><td>" +
          row.planFinish +
          "</td><td>" +
          row.prodReceipt +
          "</td><td>" +
          row.shipOut +
          "</td><td>" +
          stage +
          "</td><td>" +
          row.stockQty +
          "</td><td>" +
          stockTag +
          "</td></tr>"
        );
      })
      .join("");
    meta.textContent =
      "演示查询日 " +
      DEMO_QUERY_DATE +
      "，本页 " +
      rows.length +
      " 行。数据为验收样例，规格中的 * 为乘号。";
  }

  function search() {
    render(LINES.filter(matchRow));
  }

  document.getElementById("btn-search").addEventListener("click", search);
  document.getElementById("btn-reset").addEventListener("click", () => {
    document.getElementById("f-order").value = "";
    document.getElementById("f-customer").value = "";
    document.getElementById("f-start").value = "";
    document.getElementById("f-end").value = "";
    document.getElementById("f-materials").value = "";
    document.getElementById("f-spec").value = "";
    document.getElementById("f-overdue").checked = true;
    search();
  });

  search();
})();