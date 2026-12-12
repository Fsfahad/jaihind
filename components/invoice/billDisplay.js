//------------------------------------------------------------------------------
// Shared display rules for every bill format (bill.html, oldBill.html,
// systemBill.html, offlineBill.html). Loaded after data.js, predefined.js and
// the page's own script, right before liveBillBridge.js.
//
// - Shows or hides the GSTIN line and prints the extra custom GSTIN line.
// - Shows or hides the "GST Payable by" line.
// - Prints the signature note (default line or the custom one).
// - Fills the branch offices table with the branch names and mobile numbers.
//------------------------------------------------------------------------------

(function () {
  "use strict";

  if (typeof predefined === "undefined") return;

  var format = document.body.getAttribute("data-live-preview") || "";
  var header = predefined.billHeader || {};

  // A saved entry that holds only the label (or nothing) is treated as empty
  // and the company GSTIN is used, the same way billHeader.js fills the line,
  // so the GSTIN line is never hidden while a number exists.
  function gstInForFormat() {
    var saved = "";
    if (format === "offline") saved = (predefined.offlineBill || {}).gstIn || "";
    else if (format !== "new") saved = header.gstIn || "";
    if (hasGstIn(saved)) return saved;
    return company.gstIn || "";
  }

  // "GSTIN :29BTOPS..." and "GSTIN:" alone must not show an empty line.
  function hasGstIn(value) {
    return (
      String(value || "")
        .replace(/^\s*GSTIN\s*:?\s*/i, "")
        .trim() !== ""
    );
  }

  //------------------------------------------------------------------------------
  // GSTIN line and the extra custom line
  //------------------------------------------------------------------------------

  var showGstIn = header.showGstIn !== false && hasGstIn(gstInForFormat());
  var gstInCell = document.getElementById("gstInCell");
  var gstInWrap = document.getElementById("gstInWrap");
  var gstInNode = document.getElementById("gstIn");

  if (gstInCell) {
    // NEW bill: the cell is hidden, so the bill copy label next to it stays.
    gstInCell.style.display = showGstIn ? "" : "none";
  } else if (gstInWrap) {
    gstInWrap.style.display = showGstIn ? "" : "none";
  } else if (gstInNode) {
    gstInNode.style.display = showGstIn ? "" : "none";
  }

  var customText = String(header.gstInCustom || "").trim();
  var customLine = document.getElementById("gstInCustom");
  var customRow = document.getElementById("gstInCustomRow");
  if (customLine) {
    customLine.textContent = customText;
    customLine.style.display = customText ? "" : "none";
  }
  if (customRow) customRow.style.display = customText ? "" : "none";

  //------------------------------------------------------------------------------
  // GST payable line
  //------------------------------------------------------------------------------

  var payable = document.getElementById("gstMessage");
  if (payable) {
    payable.style.display = header.showGstPayable === false ? "none" : "";
  }

  //------------------------------------------------------------------------------
  // Computer generated note above the signature
  //------------------------------------------------------------------------------

  var generatingNote = document.getElementById("generatingNote");
  var billSignature = document.getElementById("billSignature");
  var hasSignatureImage = !!billSignature;
  var signatureType = String((header.signatureType || "image")).trim() || "image";

  // The picture that will really be printed: the one uploaded on the
  // Predefined page, or the file the page uses as its default. When neither
  // exists the slot stays empty instead of printing a blank box.
  var signatureSrc = "";
  if (billSignature) {
    try {
      signatureSrc =
        typeof getPredefinedImage === "function"
          ? getPredefinedImage(billSignature.dataset.predefinedImage)
          : "";
    } catch (e) {
      signatureSrc = "";
    }
    if (!signatureSrc) {
      signatureSrc = billSignature.getAttribute("src") || "";
    }
  }
  var showSignatureImage = !!billSignature && signatureType !== "computer" && !!signatureSrc;

  if (generatingNote) {
    var noteText =
      typeof resolvedSignatureNote === "function"
        ? resolvedSignatureNote()
        : "";
    generatingNote.textContent = noteText;
    generatingNote.classList.add("generating-note");
    if (hasSignatureImage) {
      // Old/offline bills: the computer-generated note and the signature image
      // share the same spot, so only one of them is shown at a time.
      var showGenerating = !showSignatureImage && !!noteText;
      generatingNote.style.setProperty("display", showGenerating ? "" : "none", "important");
      if (showGenerating) generatingNote.style.marginTop = "40px";
    } else {
      generatingNote.style.display = noteText ? "" : "none";
    }
  }

  if (billSignature) {
    if (showSignatureImage) {
      billSignature.src = signatureSrc;
      billSignature.style.setProperty("display", "block", "important");
    } else {
      billSignature.style.setProperty("display", "none", "important");
    }
  }

  // Hide "Digitally Signed By" when an uploaded signature image is printed.
  var digitallySignedLabel = document.getElementById("digitallySignedLabel");
  if (digitallySignedLabel && billSignature) {
    digitallySignedLabel.style.display = showSignatureImage ? "none" : "";
  }

  //------------------------------------------------------------------------------
  // Typed digital signature printed in bold italic above the note
  //------------------------------------------------------------------------------

  var signatureLine = document.getElementById("signatureLine");
  if (signatureLine) {
    var lineText =
      typeof resolvedSignatureLine === "function"
        ? resolvedSignatureLine()
        : "";
    signatureLine.textContent = lineText;
    signatureLine.style.display = lineText ? "" : "none";
  }

  //------------------------------------------------------------------------------
  // Editable note printed directly below the digital signature line
  //------------------------------------------------------------------------------

  var signatureNote = document.getElementById("signatureNote");
  if (signatureNote) {
    var msgText =
      typeof resolvedSignatureMessage === "function"
        ? resolvedSignatureMessage()
        : "";
    signatureNote.textContent = msgText;
    signatureNote.style.display = msgText ? "" : "none";
  }

  //------------------------------------------------------------------------------
  // Custom signature text (e.g. "JAMIR HAMJA SHAIKH") printed directly above
  // "Authorised Signatory" on the left side. Used when signatureMode is "custom".
  //------------------------------------------------------------------------------

  var signatureCustom = document.getElementById("signatureCustom");
  if (signatureCustom) {
    var header = predefined.billHeader || {};
    var customText = "";
    var format = document.body.getAttribute("data-live-preview") || "new";
    if (format === "new" || format === "old" || format === "offline") {
      // Shown on new/old/offline bills; driven by the editable signatureCustomText.
      customText = String(header.signatureCustomText || "").trim();
    } else {
      var customMode = String(header.signatureMode || "").trim() === "custom";
      customText = customMode ? String(header.signatureCustomText || "").trim() : "";
    }
    signatureCustom.textContent = customText;
    signatureCustom.style.display = customText ? "" : "none";
  }

  // Date and time printed below the signature name on the new bill.
  var signatureDatetime = document.getElementById("signatureDatetime");
  if (signatureDatetime) {
    var now = new Date();
    var dd = String(now.getDate()).padStart(2, "0");
    var mm = String(now.getMonth() + 1).padStart(2, "0");
    var yyyy = now.getFullYear();
    var hours = now.getHours();
    var ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    var hh = String(hours).padStart(2, "0");
    var min = String(now.getMinutes()).padStart(2, "0");
    signatureDatetime.textContent =
      "Time " + hh + ":" + min + " " + ampm + "  Date " + dd + "-" + mm + "-" + yyyy;
  }

  // When the custom text is shown above "Authorised Signatory", remove it from
  // the centered generating-note position.
  if (generatingNote) {
    var header2 = predefined.billHeader || {};
    if (String(header2.signatureMode || "").trim() === "custom") {
      generatingNote.style.setProperty("display", "none", "important");
    }
  }

  //------------------------------------------------------------------------------
  // Branch offices
  //------------------------------------------------------------------------------

  function savedOfflineBranches() {
    var saved = null;
    try {
      saved = JSON.parse(localStorage.getItem("offlineBranchOffices"));
    } catch (error) {
      saved = null;
    }
    if (!Array.isArray(saved)) return null;
    return saved.filter(function (branch) {
      return (
        String((branch && branch.name) || "").trim() !== "" ||
        String((branch && branch.contactDetails) || "").trim() !== ""
      );
    });
  }

  function branchesForFormat() {
    if (format === "offline") {
      var saved = savedOfflineBranches();
      // A saved list wins even when it is empty: deleting every branch row
      // must remove them from the bill, not bring the defaults back.
      if (saved) return saved;
    }
    return company.branchOffice || [];
  }

  function renderBranches(list) {
    var body = document.getElementById("branches");
    if (!body) return;

    body.innerHTML = "";

    (list || []).forEach(function (branch) {
      var name = String((branch && branch.name) || "").trim();
      var contact = String((branch && branch.contactDetails) || "").trim();
      if (!name && !contact) return;

      var row = document.createElement("tr");

      var nameCell = document.createElement("td");
      nameCell.className = "branch-name";
      nameCell.textContent = name;

      var contactCell = document.createElement("td");
      contactCell.className = "branch-contact";
      contactCell.textContent = contact;

      row.appendChild(nameCell);
      row.appendChild(contactCell);
      body.appendChild(row);
    });

    // No branch rows means no empty table left behind on the bill.
    var block = body.closest(".branch");
    var table = body.closest("table");
    var hide = body.children.length === 0;
    if (block) block.style.display = hide ? "none" : "";
    else if (table) table.style.display = hide ? "none" : "";
  }

  // Used by liveBillBridge.js while the offline bill is being typed.
  window.silsRenderBranches = renderBranches;
  renderBranches(branchesForFormat());
})();
