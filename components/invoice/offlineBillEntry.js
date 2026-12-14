//------------------------------------------------------------------------------
// Offline bill entry page
// Collects the offline bill values, keeps the bill preview in sync and saves
// the values for offlineBill.html.
//------------------------------------------------------------------------------

(function () {
  "use strict";

  var currentUser = localStorage.getItem("currentUser");
  if (!currentUser) {
    location.href = "../login/login.html";
    return;
  }
  var userLabel = document.querySelector("#user");
  if (userLabel) userLabel.textContent = currentUser;

  function formatBillNumber(value) {
    var number = parseInt(value, 10);
    return isNaN(number) ? value : String(number).padStart(4, "0");
  }

  var dateInput = document.getElementById("offBillDate");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().slice(0, 10);
  }

  // Bill numbering starts at 0001 and continues from the last generated bill.
  var billNumberInput = document.getElementById("offBillNo");
  if (billNumberInput) {
    var nextBillNumber = localStorage.getItem("currentBillNumber");
    billNumberInput.value = formatBillNumber(nextBillNumber || 1);
  }

  function read(id) {
    var node = document.getElementById(id);
    return node ? String(node.value || "").trim() : "";
  }

  //--------------------------------------------------------------------------
  // Branch offices
  // Each row is a branch name and a mobile number. The rows are saved for the
  // printed bill, where billDisplay.js prints them under the header.
  //--------------------------------------------------------------------------
  var branchRowsWrap = document.getElementById("branchRows");
  var branchItems = loadBranchItems();

  function loadBranchItems() {
    var saved = null;
    try {
      saved = JSON.parse(localStorage.getItem("offlineBranchOffices"));
    } catch (error) {
      saved = null;
    }
    var source = Array.isArray(saved) ? saved : company.branchOffice || [];
    return source.map(function (branch) {
      return {
        name: String((branch && branch.name) || ""),
        contactDetails: String((branch && branch.contactDetails) || ""),
      };
    });
  }

  // Empty rows are not saved and not printed, so a half typed row never
  // leaves a blank line behind on the bill.
  function filledBranchItems() {
    return branchItems
      .filter(function (branch) {
        return (
          branch.name.trim() !== "" || branch.contactDetails.trim() !== ""
        );
      })
      .map(function (branch) {
        return { name: branch.name.trim(), contactDetails: branch.contactDetails.trim() };
      });
  }

  function saveBranchItems() {
    localStorage.setItem(
      "offlineBranchOffices",
      JSON.stringify(filledBranchItems())
    );
  }

  function createBranchField(branch, index, key, label, columnClass) {
    var group = document.createElement("div");
    group.className = columnClass;

    var fieldLabel = document.createElement("label");
    fieldLabel.className = "bill-label";
    fieldLabel.htmlFor = "branch-" + key + "-" + index;
    fieldLabel.textContent = label;
    group.appendChild(fieldLabel);

    var input = document.createElement("input");
    input.type = "text";
    input.className = "form-control";
    input.id = "branch-" + key + "-" + index;
    input.placeholder = label;
    input.value = branch[key];
    input.addEventListener("input", function () {
      branch[key] = input.value;
      saveBranchItems();
      scheduleSend();
    });
    group.appendChild(input);

    return group;
  }

  function renderBranchRows() {
    if (!branchRowsWrap) return;
    branchRowsWrap.innerHTML = "";

    if (!branchItems.length) {
      var empty = document.createElement("p");
      empty.className = "mi-list-empty";
      empty.textContent =
        'No branch offices yet. Use "Add New Branch" to create one.';
      branchRowsWrap.appendChild(empty);
      return;
    }

    branchItems.forEach(function (branch, index) {
      var row = document.createElement("div");
      row.className = "row g-2 align-items-end mi-branch-row";

      row.appendChild(
        createBranchField(branch, index, "name", "Branch Name", "col-md-5")
      );
      row.appendChild(
        createBranchField(
          branch,
          index,
          "contactDetails",
          "Mobile Number",
          "col-md-5"
        )
      );

      // Delete removes the whole row, not only the values inside it.
      var actions = document.createElement("div");
      actions.className = "col-md-2";
      var removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "mi-btn mi-btn-danger w-100";
      removeBtn.textContent = "Delete";
      removeBtn.setAttribute("aria-label", "Delete this branch");
      removeBtn.addEventListener("click", function () {
        branchItems.splice(index, 1);
        renderBranchRows();
        saveBranchItems();
        scheduleSend();
      });
      actions.appendChild(removeBtn);
      row.appendChild(actions);

      branchRowsWrap.appendChild(row);
    });
  }

  renderBranchRows();

  var addBranchBtn = document.getElementById("addBranchBtn");
  if (addBranchBtn) {
    addBranchBtn.addEventListener("click", function () {
      branchItems.push({ name: "", contactDetails: "" });
      renderBranchRows();
      scheduleSend();
    });
  }

  //--------------------------------------------------------------------------
  // Amount
  //--------------------------------------------------------------------------
  function calculateOfflineBill() {
    var amount = parseFloat(read("offAmount")) || 0;
    var rate = parseFloat(read("offRate")) || 0;
    var advance = parseFloat(read("offAdvance")) || 0;

    // Without "No. of Bales" the typed amount is the amount of the bill; the
    // rate is still used while no amount has been typed.
    var total = (amount || rate) - advance;
    document.getElementById("offTotal").value = Math.round(total * 100) / 100;
  }

  ["offAmount", "offRate", "offAdvance"].forEach(function (id) {
    var input = document.getElementById(id);
    if (!input) return;
    input.addEventListener("input", calculateOfflineBill);
    input.addEventListener("change", calculateOfflineBill);
  });

  //--------------------------------------------------------------------------
  // Live preview
  //--------------------------------------------------------------------------
  var stage = document.getElementById("previewStage");
  var frame = document.getElementById("previewFrame");
  var frameWidth = 1240;
  var frameHeight = 900;
  var sendTimer = null;

  function collect() {
    var transport = document.getElementById("offTransport");
    return {
      billNumber: read("offBillNo"),
      billDate: read("offBillDate"),
      lorryNumber: read("offLrNo"),
      lorryOwnerName: read("offLrOwner"),
      driverName: read("offDName"),
      dlNumber: read("offDlN"),
      shipFrom: read("offFrom"),
      shipTo: read("offTo"),
      consignor: read("offConsignor"),
      consignorAddress: read("offConsignorAddress"),
      consignee: read("offConsignee"),
      consigneeAddress: read("offConsigneeAddress"),
      description: read("offDescription"),
      branches: filledBranchItems(),
      weight: read("offWeight"),
      rate: read("offRate"),
      amount: read("offAmount"),
      advancePay: read("offAdvance"),
      totalPayable: read("offTotal"),
      remark1: read("offRemark1"),
      remark2: read("offRemark2"),
      transport: transport ? transport.checked : true,
    };
  }

  function send() {
    if (!frame.contentWindow) return;
    frame.contentWindow.postMessage(
      { type: "sils:bill-preview", data: collect() },
      "*"
    );
    setTimeout(measure, 150);
  }

  function scheduleSend() {
    clearTimeout(sendTimer);
    sendTimer = setTimeout(send, 120);
  }

  function fit() {
    var width = stage.clientWidth || frameWidth;
    var scale = Math.min(1, width / frameWidth);
    frame.style.transform = "scale(" + scale + ")";
    stage.style.height = Math.round(frameHeight * scale) + "px";
  }

  function measure() {
    try {
      var doc = frame.contentDocument;
      if (doc && doc.body) frameHeight = Math.max(760, doc.body.scrollHeight);
    } catch (error) {
      /* keep the fallback height if the frame cannot be measured */
    }
    frame.style.height = frameHeight + "px";
    fit();
  }

  frame.addEventListener("load", function () {
    measure();
    send();
    setTimeout(measure, 500);
  });

  window.addEventListener("message", function (event) {
    if (!event.data || event.data.type !== "sils:bill-preview-ready") return;
    send();
  });

  var form = document.getElementById("offlineBillForm");
  form.addEventListener("input", scheduleSend);
  form.addEventListener("change", scheduleSend);
  window.addEventListener("resize", fit);

  // Keep the preview scaled down when the window or the panel is narrower.
  if (window.ResizeObserver) {
    new ResizeObserver(fit).observe(stage);
  }

  frame.src = "./offlineBill.html?preview=1";

  //--------------------------------------------------------------------------
  // Saving and opening the offline bill
  //--------------------------------------------------------------------------
  // savePdf (optional): open the bill ready for "Save as PDF" instead of a
  // plain view, exactly like the Cotton LR bill on the Generate Bill page.
  function generateOfflineBill(savePdf) {
    calculateOfflineBill();

    var values = {
      billNumber: read("offBillNo"),
      billDate: read("offBillDate"),
      lorryNumber: read("offLrNo"),
      lorryOwnerName: read("offLrOwner"),
      driverName: read("offDName"),
      dlNumber: read("offDlN"),
      shipFrom: read("offFrom"),
      shipTo: read("offTo"),
      consignor: read("offConsignor"),
      consignorAddress: read("offConsignorAddress"),
      consignee: read("offConsignee"),
      consigneeAddress: read("offConsigneeAddress"),
      weight: read("offWeight"),
      rate: read("offRate"),
      advancePay: read("offAdvance"),
      totalPayable: read("offTotal"),
      description: read("offDescription"),
    };

    Object.keys(values).forEach(function (key) {
      localStorage.setItem(key, values[key]);
    });

    localStorage.setItem("offlineAmount", read("offAmount"));
    localStorage.setItem("offlineRemark1", read("offRemark1"));
    localStorage.setItem("offlineRemark2", read("offRemark2"));
    var transport = document.getElementById("offTransport");
    localStorage.setItem(
      "offlineTransport",
      transport && transport.checked ? "1" : "0"
    );

    saveBranchItems();

    localStorage.setItem(
      "currentBillNumber",
      (parseInt(values.billNumber, 10) || 0) + 1
    );

    location.href = savePdf
      ? "./offlineBill.html?pdf=1"
      : "./offlineBill.html";
  }

  document
    .getElementById("offlineGenerateBtn")
    .addEventListener("click", function () {
      generateOfflineBill(false);
    });

  var savePdfBtn = document.getElementById("offlineSavePdfBtn");
  if (savePdfBtn) {
    savePdfBtn.addEventListener("click", function () {
      generateOfflineBill(true);
    });
  }
})();
