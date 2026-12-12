//------------------------------------------------------------------------------
// Live bill bridge
// The bill format pages include this file. When a page is opened with
// ?preview=1 it renders empty and is filled with the values posted by the bill
// entry form (generateBill.html), so it always shows what is being typed.
//------------------------------------------------------------------------------

(function () {
  "use strict";

  var format = document.body.getAttribute("data-live-preview");
  var inPreview = new URLSearchParams(location.search).get("preview") === "1";

  if (!format || !inPreview) return;

  function withPerBale(value) {
    return value ? value + "/-" : "";
  }

  // NEW bill (bill.html): values are appended after the label text in the page.
  var NEW_FIELDS = [
    { id: "billNumber", key: "billNumber" },
    { id: "billDate", key: "billDate" },
    { id: "lorryNumber", key: "lorryNumber" },
    { id: "lorryOwnerName", key: "lorryOwnerName" },
    { id: "driverName", key: "driverName" },
    { id: "dlNumber", key: "dlNumber" },
    { id: "shipFrom", key: "shipFrom" },
    { id: "shipTo", key: "shipTo" },
    { id: "consignor", key: "consignor" },
    { id: "cgrAddress", key: "consignorAddress" },
    { id: "consignee", key: "consignee" },
    { id: "cgeAddress", key: "consigneeAddress" },
    { id: "bales", key: "numberBales" },
    { id: "quality", key: "quality" },
    { id: "prNumber", key: "prNumber" },
    { id: "pMark", key: "pMark" },
    { id: "lotNumber", key: "lotnumber" },
    { id: "invoNumber", key: "invoiceNumber" },
    { id: "weight", key: "weight" },
    { id: "rate", key: "rate", format: withPerBale },
    { id: "advance", key: "advancePay" },
    { id: "total", key: "totalPayable" },
    { id: "note", key: "note" },
    { id: "remark", key: "remark" },
  ];

  // OLD bill (oldBill.html): bill values live in disabled inputs.
  var OLD_FIELDS = [
    { id: "lrNo", key: "lorryNumber", mode: "value" },
    { id: "lrOName", key: "lorryOwnerName", mode: "value" },
    { id: "dName", key: "driverName", mode: "value" },
    { id: "DlN", key: "dlNumber", mode: "value" },
    { id: "state0", key: "shipFrom", mode: "value" },
    { id: "state1", key: "shipTo", mode: "value" },
    { id: "consir", key: "consignor", mode: "value" },
    { id: "consiradd", key: "consignorAddress" },
    { id: "consie", key: "consignee", mode: "value" },
    { id: "consieadd", key: "consigneeAddress" },
    { id: "datein", key: "billDate", mode: "value" },
    { id: "BillNo", key: "billNumber", mode: "value" },
    { id: "bales", key: "numberBales", mode: "value" },
    { id: "QL", key: "quality", mode: "value" },
    { id: "prno", key: "prNumber", mode: "value" },
    { id: "PM", key: "pMark", mode: "value" },
    { id: "lNo", key: "lotnumber", mode: "value" },
    { id: "InNo", key: "invoiceNumber", mode: "value" },
    { id: "weights", key: "weight", mode: "value" },
    { id: "rate", key: "rate", mode: "value", format: withPerBale },
    { id: "aRs", key: "advancePay", mode: "value" },
    { id: "tRs", key: "totalPayable", mode: "value" },
  ];

  // SYSTEM bill (systemBill.html): bill values are spans inside the tables.
  var SYSTEM_FIELDS = [
    { id: "lrNo", key: "lorryNumber", mode: "value" },
    { id: "lrOName", key: "lorryOwnerName", mode: "value" },
    { id: "dName", key: "driverName", mode: "value" },
    { id: "DlN", key: "dlNumber", mode: "value" },
    { id: "state0", key: "shipFrom", mode: "value" },
    { id: "state1", key: "shipTo", mode: "value" },
    { id: "consir", key: "consignor", mode: "value" },
    { id: "consiradd", key: "consignorAddress" },
    { id: "consie", key: "consignee", mode: "value" },
    { id: "consieadd", key: "consigneeAddress" },
    { id: "datein", key: "billDate", mode: "value" },
    { id: "BillNo", key: "billNumber", mode: "value" },
    { id: "bales", key: "numberBales" },
    { id: "quality", key: "quality" },
    { id: "prNumber", key: "prNumber" },
    { id: "pMark", key: "pMark" },
    { id: "lotNumber", key: "lotnumber" },
    { id: "invoNumber", key: "invoiceNumber" },
    { id: "weight", key: "weight" },
    { id: "rate", key: "rate", format: withPerBale },
    { id: "advance", key: "advancePay" },
    { id: "total", key: "totalPayable" },
  ];

  // OFFLINE bill (offlineBill.html): the printable fields are inputs.
  var OFFLINE_FIELDS = [
    { id: "lrNo", key: "lorryNumber", mode: "value" },
    { id: "lrOName", key: "lorryOwnerName", mode: "value" },
    { id: "dName", key: "driverName", mode: "value" },
    { id: "DlN", key: "dlNumber", mode: "value" },
    { id: "state0", key: "shipFrom", mode: "value" },
    { id: "state1", key: "shipTo", mode: "value" },
    { id: "consir", key: "consignor", mode: "value" },
    { id: "consiradd", key: "consignorAddress", mode: "value" },
    { id: "consie", key: "consignee", mode: "value" },
    { id: "consieadd", key: "consigneeAddress", mode: "value" },
    { id: "datein", key: "billDate", mode: "value" },
    { id: "BillNo", key: "billNumber", mode: "value" },
    { id: "bales", key: "numberBales", mode: "value" },
    { id: "QL", key: "quality", mode: "value" },
    { id: "prno", key: "prNumber", mode: "value" },
    { id: "PM", key: "pMark", mode: "value" },
    { id: "lNo", key: "lotnumber", mode: "value" },
    { id: "InNo", key: "invoiceNumber", mode: "value" },
    { id: "weights", key: "weight", mode: "value" },
    { id: "rate", key: "rate", mode: "value" },
    { id: "iRs", key: "amount", mode: "value" },
    { id: "aRs", key: "advancePay", mode: "value" },
    { id: "tRs", key: "totalPayable", mode: "value" },
    { id: "tbb", key: "remark1", mode: "value" },
    { id: "tp", key: "remark2", mode: "value" },
    { id: "description", key: "description", mode: "value" },
    { id: "tao", key: "transport", mode: "checked" },
  ];

  var fields =
    format === "new"
      ? NEW_FIELDS
      : format === "old"
      ? OLD_FIELDS
      : format === "system"
      ? SYSTEM_FIELDS
      : OFFLINE_FIELDS;
  var bases = {};
  var flashTimers = {};
  var firstFill = true;

  // The NEW bill page keeps its labels in the same element as the value
  // ("From: " + value), so remember the label before filling anything in.
  if (format === "new") {
    fields.forEach(function (field) {
      if (field.mode === "value") return;
      var node = document.getElementById(field.id);
      if (node) bases[field.id] = node.innerHTML;
    });
  }

  // Nothing has been typed yet: start from an empty bill instead of the last
  // bill saved in this browser. This runs after the bill page's own script so
  // its default placeholders are cleared again.
  function blank() {
    fields.forEach(function (field) {
      var node = document.getElementById(field.id);
      if (!node || field.mode === "checked") return;
      if (field.mode === "value") node.value = "";
      else node.innerHTML = bases[field.id] || "";
    });
    document.title = "";
    var titleNode = document.getElementById("title");
    if (titleNode) titleNode.textContent = "";
  }

  var style = document.createElement("style");
  style.textContent =
    "@keyframes silsPreviewFlash{0%{background-color:#fde68a;}100%{background-color:transparent;}}" +
    ".sils-preview-flash{animation:silsPreviewFlash 1.1s ease-out;}";
  document.head.appendChild(style);

  function flash(node, id) {
    if (firstFill) return;
    node.classList.remove("sils-preview-flash");
    void node.offsetWidth;
    node.classList.add("sils-preview-flash");
    clearTimeout(flashTimers[id]);
    flashTimers[id] = setTimeout(function () {
      node.classList.remove("sils-preview-flash");
    }, 1100);
  }

  function apply(data) {
    var title = (data.lorryNumber || "") + "-" + (data.billNumber || "");
    document.title = title;
    var titleNode = document.getElementById("title");
    if (titleNode) titleNode.textContent = title;

    fields.forEach(function (field) {
      var node = document.getElementById(field.id);
      if (!node) return;

      var value = data[field.key] == null ? "" : String(data[field.key]);
      if (field.format) value = field.format(value);

      if (field.mode === "checked") {
        if (node.checked !== !!data[field.key]) {
          node.checked = !!data[field.key];
          flash(node, field.id);
        }
      } else if (field.mode === "value") {
        if (node.value !== value) {
          node.value = value;
          flash(node, field.id);
        }
      } else {
        var next = (bases[field.id] || "") + value;
        if (node.innerHTML !== next) {
          node.innerHTML = next;
          flash(node, field.id);
        }
      }
    });

    firstFill = false;
  }

  // The offline bill entry form sends its branch rows, so adding, editing or
  // deleting a branch updates the preview straight away.
  function applyBranches(data) {
    if (!Array.isArray(data.branches)) return;
    if (typeof window.silsRenderBranches !== "function") return;
    window.silsRenderBranches(data.branches);
  }

  window.addEventListener("message", function (event) {
    var payload = event.data;
    if (!payload || payload.type !== "sils:bill-preview" || !payload.data) return;
    apply(payload.data);
    applyBranches(payload.data);
  });

  function ready() {
    blank();
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "sils:bill-preview-ready" }, "*");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ready);
  } else {
    ready();
  }
})();
