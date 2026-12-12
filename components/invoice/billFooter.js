//------------------------------------------------------------------------------
// SHARED BILL FOOTER
// One footer block for the New, Old, System and Offline bills. billFooter.js
// draws the block into #billFooter and adapts the element types to the format
// (inputs for the old/offline/system bills, spans for the new bill), so a
// change here appears on every bill format.
//------------------------------------------------------------------------------

(function () {
  "use strict";

  var mount = document.getElementById("billFooter");
  if (!mount || mount.getAttribute("data-rendered") === "1") return;

  var format = document.body.getAttribute("data-live-preview") || "new";
  var prefix =
    {
      new: "newBill",
      old: "oldBill",
      system: "systemBill",
      offline: "offlineBill",
    }[format] || "newBill";

  // No picture is written into this file: the signature comes from the
  // predefined information, so a newly uploaded signature is what prints.
  var signatureSrc = "";

  var hasSignatureImage = true;

  // Every bank detail is printed from the predefined company data (filled
  // below), never from a value written into this file.
  var bankInput = function (id, label) {
    return "<span id=\"" + id + "\"></span>";
  };

  // Note element differs by format: a span/p for the new bill (appended by
  // bill.js) and an input for the others (value set by the page script).
  var noteText = typeof note !== "undefined" && note ? String(note) : "";
  var noteHtml =
    format === "new"
      ? '<p id="note" class="footer-note">Note: </p>'
      : '<input id="note" style="color: black;" class="note1 footer-note" type="text" value="NOTE : ' +
        noteText +
        '" style="font-weight: bolder; margin-top: 1%;" disabled>';

  // GST payable element differs by format too.
  var gstHtml =
    format === "new"
      ? '<p id="gstMessage" class="footer-gst"></p>'
      : format === "system"
      ? '<p id="gstMessage" class="footer-gst" style="display: inline-block; margin-top: 2%; font-weight: bold;">GST Payable by : Consignor/Consignee only</p>'
      : '<h4 id="gstMessage" class="footer-gst" style="display: inline-block;">GST Payable by : Consignor/Consignee only</h4>';

  // Signature block.
  var signatureHtml = "";
  if (hasSignatureImage) {
    signatureHtml =
      '<div class="signature">' +
      '<img id="billSignature" data-predefined-image="' +
      prefix +
      '.signature" src="' +
      signatureSrc +
      '" alt="DigitallySigned" border="0">' +
      '<h5 class="generating-note" id="generatingNote" style="display:none;">"This is a computer generated L.R, hence no signature required."</h5>' +
      '<p id="signatureLine" class="signature-line" style="display:none;"></p>' +
      '<p id="signatureCustom" class="signature-custom"></p>' +
      (format === "new" || format === "old" || format === "offline" || format === "system" ? '<p id="signatureDatetime" class="signature-datetime"></p>' : '') +
      '<p id="signatureNote" class="signature-note">Authorised Signatory</p>' +
      '<div class="signature-captions">' +
      '<h5 class="sign1">Sig. Lorry Owner or Driver</h5>' +
      "</div>" +
      "</div>";
  } else {
    signatureHtml =
      '<div class="signature">' +
      '<h5 class="generating-note" id="generatingNote">"This is a computer generated L.R, hence no signature required."</h5>' +
      '<p id="signatureLine" class="signature-line" style="display:none;"></p>' +
      '<p id="signatureCustom" class="signature-custom"></p>' +
      (format === "new" || format === "old" || format === "offline" || format === "system" ? '<p id="signatureDatetime" class="signature-datetime"></p>' : '') +
      '<p id="signatureNote" class="signature-note">Authorised Signatory</p>' +
      "</div>";
  }

  // New bill has the generating note without display:none (handled by billDisplay).
  if (format === "new" && hasSignatureImage) {
    signatureHtml = signatureHtml.replace(
      'style="display:none;"',
      'style="display:none;"'
    );
  }

  var bankHtml =
    '<table class="bank-details-table">' +
    "<tr><td>BANK NAME : " +
    bankInput("bankName") +
    "</td></tr>" +
    "<tr><td>BRANCH : " +
    bankInput("bankBranch") +
    "</td></tr>" +
    "<tr><td>A/C : " +
    bankInput("accountNumber") +
    "</td></tr>" +
    "<tr><td>IFSC CODE : " +
    bankInput("ifscCode") +
    "</td></tr>" +
    "</table>";

  var disclaimerDefault =
    format === "new"
      ? "Disclaimer: "
      : "1. Goods booked at Owner's Risk(Contents not Checked. 2. We are not responssible for any loss of goods caused due to theft, accident, riot, rainwater, etc. or any other damage.";

  mount.innerHTML =
    '<div class="bill-footer">' +
    '  <div class="footer-top">' +
    '    <div class="footer-left">' +
    '      <p id="digitallySignedLabel" class="footer-signed-label">Digitally Signed By</p>' +
    signatureHtml +
    noteHtml +
    gstHtml +
    "    </div>" +
    '    <div class="footer-right">' +
    bankHtml +
    "    </div>" +
    "  </div>" +
    '  <p id="disclaimer" class="footer-disclaimer">' +
    disclaimerDefault +
    "</p>" +
    '  <hr class="footer-separator" />' +
    "</div>";

  // Match the data-predefined-image attribute style used by billHeader.js.
  var sigImg = mount.querySelector("#billSignature");
  if (sigImg) sigImg.setAttribute("data-predefined-image", prefix + ".signature");

  // This file is loaded before data.js on some pages, so the predefined
  // values may not exist yet: fill the bank box once now and again as soon as
  // the page data is in place. Whatever is edited in the predefined
  // information is therefore what the bill prints.
  function applyPredefinedFooterData() {
    var bank =
      (typeof company !== "undefined" && company && company.bankDetails) || {};
    var bankValues = {
      bankName: bank.bankName,
      bankBranch: bank.branchName,
      accountNumber: bank.accountNumber,
      ifscCode: bank.ifscCode,
    };

    Object.keys(bankValues).forEach(function (id) {
      var cell = mount.querySelector("#" + id);
      if (cell) cell.textContent = bankValues[id] || "";
    });

    var noteEl = mount.querySelector("#note");
    var hasNote = noteEl && String(noteEl.value || noteEl.textContent || "").trim();
    if (noteEl && !hasNote && typeof note !== "undefined" && note) {
      if (noteEl.tagName === "INPUT") noteEl.value = "NOTE : " + note;
      else noteEl.textContent = note;
    }
  }

  applyPredefinedFooterData();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyPredefinedFooterData);
  }

  mount.setAttribute("data-rendered", "1");
})();
