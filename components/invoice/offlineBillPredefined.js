//------------------------------------------------------------------------------
// OFFLINE bill format
// Applies the editable predefined information and the bill details typed on
// the Generate Bill form (stored in localStorage by generateBill.js).
//------------------------------------------------------------------------------

(function () {
  "use strict";

  function setValue(id, value) {
    var element = document.getElementById(id);
    if (element) element.value = value == null ? "" : value;
  }

  function setText(id, value) {
    var element = document.getElementById(id);
    if (element) element.textContent = value == null ? "" : value;
  }

  function stored(key, fallback) {
    var value = localStorage.getItem(key);
    return value === null || value === "" ? fallback || "" : value;
  }

  // Bill details entered on the Generate Bill page.
  setValue("BillNo", stored("billNumber", "0001"));
  setValue("datein", stored("billDate", new Date().toISOString().slice(0, 10)));
  setValue("lrNo", stored("lorryNumber"));
  setValue("lrOName", stored("lorryOwnerName"));
  setValue("dName", stored("driverName"));
  setValue("DlN", stored("dlNumber"));
  setValue("state0", stored("shipFrom"));
  setValue("state1", stored("shipTo"));
  setValue("consir", stored("consignor"));
  setValue("consiradd", stored("consignorAddress"));
  setValue("consie", stored("consignee"));
  setValue("consieadd", stored("consigneeAddress"));
  setValue("weights", stored("weight"));
  setValue("rate", stored("rate"));
  setValue("aRs", stored("advancePay"));
  setValue("tRs", stored("totalPayable"));

  // Fields that only exist on the offline bill.
  setValue("iRs", stored("offlineAmount"));
  setValue("tbb", stored("offlineRemark1"));
  setValue("tp", stored("offlineRemark2"));

  var transportTick = document.getElementById("tao");
  if (transportTick) {
    transportTick.checked = stored("offlineTransport", "1") === "1";
  }

  // The header is drawn and filled by billHeader.js.

  // The branch offices are printed by billDisplay.js, which uses the rows
  // added on the Offline Bill entry page (or the predefined branches).

  // The single Description of Goods line, with no placeholder text.
  setValue("description", stored("description"));
  var descriptionField = document.getElementById("description");
  if (descriptionField) descriptionField.removeAttribute("placeholder");

  // Bank details.
  setValue("bankName", company.bankDetails.bankName);
  setValue("bankBranch", company.bankDetails.branchName);
  setValue("accountNumber", company.bankDetails.accountNumber);
  setValue("ifscCode", company.bankDetails.ifscCode);

  // Footer text.
  setValue(
    "note",
    (predefined.offlineBill.notePrefix || "") + note
  );
  setText("gstMessage", predefined.billHeader.gstMessage);
  setText("disclaimer", predefined.offlineBill.disclaimer);
})();
