//------------------------------------------------------------------------------
// Live bill preview for the bill entry form
// Keeps the bill formats (new / old / system) below the form in sync with the
// values being typed above, and highlights each field as it changes.
//------------------------------------------------------------------------------

(function () {
  "use strict";

  var form = document.getElementById("generateBillForm");
  var stage = document.getElementById("liveBillStage");
  var frame = document.getElementById("liveBillFrame");
  if (!form || !stage || !frame) return;

  var FORMATS = {
    old: "./oldBill.html?preview=1",
  };

  var frameWidth = 1240;
  var frameHeight = 900;
  var sendTimer = null;
  var format = "old";

  var tabs = Array.prototype.slice.call(
    document.querySelectorAll(".mi-preview-tab[data-format]")
  );

  function read(id) {
    var node = document.getElementById(id);
    return node ? String(node.value || "").trim() : "";
  }

  function collect() {
    var remark = document.getElementById("remarksList");
    return {
      billNumber: read("billNumber"),
      billDate: read("billDate"),
      lorryNumber: read("lrNumber"),
      lorryOwnerName: read("lrOwner"),
      driverName: read("drName"),
      dlNumber: read("dlNumber"),
      shipFrom: read("shipFrom"),
      shipTo: read("shipTo"),
      consignor: read("consignor"),
      consignorAddress: read("cgrAddress"),
      consignee: read("consignee"),
      consigneeAddress: read("cgeAddress"),
      numberBales: read("balesNumber"),
      quality: read("quality"),
      weight: read("weight"),
      rate: read("rate"),
      advancePay: read("advancePay"),
      totalPayable: read("totalPay"),
      prNumber: read("prNumber"),
      pMark: read("pMark"),
      lotnumber: read("lotNumber"),
      invoiceNumber: read("invoiceNumber"),
      remark: remark ? String(remark.value || "") : "",
      note: read("note"),
    };
  }

  function send() {
    if (!frame.contentWindow) return;
    frame.contentWindow.postMessage(
      { type: "sils:bill-preview", data: collect() },
      "*"
    );
    // Long addresses or remarks can make the bill taller; follow the content.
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
      if (doc && doc.body) {
        frameHeight = Math.max(760, doc.body.scrollHeight);
      }
    } catch (error) {
      /* the frame cannot be measured here; keep the fallback height */
    }
    frame.style.height = frameHeight + "px";
    fit();
  }

  function loadFormat(name) {
    format = FORMATS[name] ? name : "old";
    tabs.forEach(function (tab) {
      tab.classList.toggle(
        "is-active",
        tab.getAttribute("data-format") === format
      );
    });
    frameHeight = 900;
    frame.src = FORMATS[format];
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

  form.addEventListener("input", scheduleSend);
  form.addEventListener("change", scheduleSend);

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      loadFormat(tab.getAttribute("data-format"));
    });
  });

  window.addEventListener("resize", fit);

  // The preview panel changes width on its own when the window is resized or
  // the browser panel is reopened, so follow its size directly as well.
  if (window.ResizeObserver) {
    new ResizeObserver(fit).observe(stage);
  }

  loadFormat("old");
})();
