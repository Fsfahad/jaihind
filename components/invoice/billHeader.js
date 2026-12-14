//------------------------------------------------------------------------------
// SHARED BILL HEADER
// One header block for the New, Old, System and Offline bills. billHeader.js
// draws the block into #billHeader and fills it from the same company details,
// so a change here appears on every bill format.
//------------------------------------------------------------------------------

(function () {
  "use strict";

  // Inject the JH logo as a subtle background watermark on every bill format.
  (function addWatermark() {
    var wm = document.querySelector(".bill-watermark");

    if (!wm) {
      wm = document.createElement("div");
      wm.className = "bill-watermark";
      wm.setAttribute("aria-hidden", "true");
      var img = document.createElement("img");
      // The fade is part of the picture (jh-soft.png): a CSS opacity layer
      // prints on an opaque white box that hides the table lines under it.
      img.src = "../../image/jh-soft.png";
      img.alt = "";
      wm.appendChild(img);
    }

    // The mark belongs in the middle of the goods table, on screen and on
    // paper alike. It is therefore moved inside that block instead of being
    // pinned to page coordinates: a printed bill lays the columns out
    // differently, and a mark placed by measurement would then sit beside the
    // table rather than behind it. Inside the block, 50% / 50% is the middle
    // in every layout and in both media.
    function mount() {
      var cells = document.querySelectorAll("th");
      var rate = null;

      for (var i = 0; i < cells.length; i++) {
        // "Rate Per Bale" on three formats, plain "Rate" on the offline one.
        if (/^\s*rate\b/i.test(cells[i].textContent || "")) {
          rate = cells[i];
          break;
        }
      }

      if (!rate) {
        if (!wm.parentNode && document.body) document.body.appendChild(wm);
        return;
      }

      var band = rate.getBoundingClientRect();
      var line = band.top + band.height / 2;
      var heads = [].slice.call(cells).filter(function (th) {
        var box = th.getBoundingClientRect();
        return box.width > 0 && Math.abs(box.top + box.height / 2 - line) <= 40;
      });

      // The goods block is the smallest element that holds every column.
      var host = heads.length ? heads[0].parentElement : rate.parentElement;
      while (host && host !== document.body) {
        var holdsAll = heads.every(function (th) {
          return host.contains(th);
        });
        if (holdsAll) break;
        host = host.parentElement;
      }

      if (!host || host === document.body) {
        if (!wm.parentNode && document.body) document.body.appendChild(wm);
        return;
      }

      host.classList.add("bill-watermark-host");
      if (wm.parentNode !== host) host.appendChild(wm);
    }

    mount();
    window.addEventListener("load", mount);
    window.setTimeout(mount, 400);
  })();

  var mount = document.getElementById("billHeader");
  if (!mount || mount.getAttribute("data-rendered") === "1") return;

  var format = document.body.getAttribute("data-live-preview") || "new";

  function text(id, value) {
    var element = document.getElementById(id);
    if (element) element.textContent = value == null ? "" : value;
  }

  function clean(value, labelPattern) {
    return String(value == null ? "" : value)
      .replace(labelPattern, "")
      .trim();
  }

  mount.innerHTML =
    '<div class="bill-header">' +
    '  <div class="bill-header-left">' +
    '    <div class="bill-header-brand">' +
    '      <img id="truckImage" data-predefined-image="newBill.truck" src="../images/symbol.jpg" alt="lorry" />' +
    '      <img id="logoImage" data-predefined-image="newBill.logo" src="" alt="JAI HIND TRANSPORT" />' +
    '      <p id="subject" class="bill-header-subject">SUBJECT TO BIDAR JURISDICTION</p>' +
    "    </div>" +
    '    <h5 id="companyName" class="bill-header-company">JAI HIND TRANSPORT</h5>' +
    '    <p id="agentType" class="bill-header-agent">COMMISSION AGENT</p>' +
    '    <table class="bill-header-lines">' +
    "      <tr>" +
    '        <td id="gstInCell"><p id="gstIn">GSTIN:</p></td>' +
    '        <td><p id="billType"></p></td>' +
    "      </tr>" +
    '      <tr id="gstInCustomRow">' +
    '        <td colspan="2"><p id="gstInCustom" style="display: none;"></p></td>' +
    "      </tr>" +
    "      <tr>" +
    '        <td colspan="2"><p id="expressService">EXPRESS SERVICE TO:</p></td>' +
    "      </tr>" +
    "    </table>" +
    "  </div>" +
    '  <div class="bill-header-right">' +
    '    <div class="bill-header-qr-row">' +
    '      <div class="bill-header-qr">' +
    '        <img id="qrImage" data-predefined-image="billHeader.qr" src="../images/jh-qr.png" alt="JH QR code" />' +
    "      </div>" +
    '      <table class="branch-table">' +
    "        <thead>" +
    "          <tr><th>BRANCH OFFICES</th><th></th></tr>" +
    "        </thead>" +
    '        <tbody id="branches"></tbody>' +
    "      </table>" +
    "    </div>" +
    '    <table class="bill-header-contact">' +
    "      <tr>" +
    '        <td><p id="pan">PAN No.</p></td>' +
    '        <td><p id="email">Email:</p></td>' +
    "      </tr>" +
    "    </table>" +
    '    <p id="address" class="bill-header-address">Address</p>' +
    '    <p id="contacts" class="bill-header-contacts">Mobiles No.</p>' +
    "  </div>" +
    "</div>";

  var prefix =
    {
      new: "newBill",
      old: "oldBill",
      system: "systemBill",
      offline: "offlineBill",
    }[format] || "newBill";

  var truck = document.getElementById("truckImage");
  var logo = document.getElementById("logoImage");
  if (truck) truck.setAttribute("data-predefined-image", prefix + ".truck");
  if (logo) logo.setAttribute("data-predefined-image", prefix + ".logo");

  // The JH QR code printed between the company name and the branch office
  // table. Its picture is the one uploaded on the Predefined page; here it is
  // only fitted. Its height becomes the height of the branch table, so the QR
  // is exactly as tall as that table, and the width follows the picture's own
  // aspect ratio (a square PNG gives a square box). It is measured out of the
  // way first, because both it and the table sit in one row.
  function fitHeaderQr() {
    var image = document.getElementById("qrImage");
    var table = document.querySelector(".branch-table");
    if (!image || !table || !image.getAttribute("src")) return;

    var markBox = image.parentElement;
    var row = table.parentElement;
    if (row) {
      row.style.flex = "1 1 auto";
      row.style.minWidth = "0";
    }

    if (!markBox) return;

    // The mark is sized from the table, so the table is measured first with the
    // mark collapsed. Without that, last time's size squeezes the table, the
    // narrower table grows taller, and the two keep chasing each other.
    // offsetHeight is used, not the rect's height: the bill is scaled by CSS
    // zoom when it prints, and the rect is then measured on the shrunken page,
    // which would set the mark too small. offsetHeight is in the same pixels
    // as the style value written below, in both screen and print.
    var previous = markBox.style.cssText;
    markBox.style.cssText = "width: 0; height: 0; overflow: hidden;";
    var start = table.offsetHeight;
    var tableWidth = table.offsetWidth;
    markBox.style.cssText = previous;
    if (!start || tableWidth < 40) return;

    // The mark now takes room beside the table, so the table gets narrower and
    // a little taller. Give the mark that taller height back, but never more
    // than half again of the first measure, so the two cannot run away.
    // Also capped in pixels: an upper limit keeps the code from eating the
    // branch table's width on a wide screen, where a taller table would
    // otherwise ask for a taller code again and again.
    var limit = Math.min(start * 1.5, 130);
    var height = start;

    function setHeight(value) {
      // Set height with !important to preserve it during print.
      markBox.style.cssText =
        "height: " + value + "px !important; width: " + value + "px;";
      void markBox.offsetWidth;
    }

    for (var pass = 0; pass < 5; pass++) {
      setHeight(height);
      var now = table.offsetHeight;
      if (!now || Math.abs(now - height) < 3) return;
      var next = Math.min(now, limit);
      if (next === height) return;
      height = next;
    }
  }

  // Ensure QR height is preserved after print
  window.addEventListener("afterprint", function() {
    fitHeaderQr();
  });

  function refreshQr() {
    fitHeaderQr();
    window.setTimeout(fitHeaderQr, 150);
  }

  // The JH QR code's picture: the default is the file shipped with the app,
  // and whatever is uploaded on the Predefined page replaces it.
  var qrImage = document.getElementById("qrImage");
  if (qrImage) {
    var qrSrc =
      typeof getPredefinedImage === "function"
        ? getPredefinedImage("billHeader.qr")
        : "";
    if (qrSrc) qrImage.src = qrSrc;
    qrImage.addEventListener("load", refreshQr);
  }

  fitHeaderQr();
  window.addEventListener("load", refreshQr);
  window.setTimeout(refreshQr, 400);
  window.addEventListener("resize", refreshQr);
  window.addEventListener("beforeprint", refreshQr);

  // The GSTIN line keeps the value saved for this bill format. A saved entry
  // that holds only the label (or nothing) counts as empty, so the company
  // GSTIN is printed instead of an empty "GSTIN:" line.
  function gstInNumber(value) {
    return clean(value, /^\s*GSTIN\s*:?\s*/i);
  }

  var gstIn = clean(company.gstIn, /^\s*GSTIN\s*:?\s*/i);
  var formatGstIn = "";
  if (format === "old" || format === "system") {
    formatGstIn = gstInNumber((predefined.billHeader || {}).gstIn);
  } else if (format === "offline") {
    formatGstIn = gstInNumber((predefined.offlineBill || {}).gstIn);
  }
  if (formatGstIn) gstIn = formatGstIn;
  gstIn = gstIn || "";

  // The jurisdiction always prints in capitals, however it was typed.
  text(
    "subject",
    "SUBJECT TO " + String(company.subjectTo || "").toUpperCase() + " JURISDICTION"
  );
  text("companyName", company.name);
  text("agentType", company.agent);
  text("gstIn", "GSTIN: " + clean(gstIn, /^\s*GSTIN\s*:?\s*/i));
  text(
    "expressService",
    "EXPRESS SERVICE TO: " +
      clean(company.expressService, /^\s*EXPRESS\s*SERVICE\s*TO\s*:?\s*/i)
  );
  text("pan", "PAN No. " + clean(company.pan, /^\s*PAN\s*No\.?\s*/i));
  text("email", "Email: " + clean(company.eamil, /^\s*Email\s*:?\s*/i));
  text("address", company.currentAddress);
  text(
    "contacts",
    "Mobiles No. " + clean(company.currentContacts, /^\s*Mobiles?\s*No\.?\s*/i)
  );

  mount.setAttribute("data-rendered", "1");
})();
