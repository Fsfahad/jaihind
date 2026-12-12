//------------------------------------------------------------------------------
// Applies the editable predefined information to the static fields of the OLD
// bill format (oldBill.html). Loaded after data.js and predefined.js, and after
// the page's own script, so it only fills the predefined values.
//------------------------------------------------------------------------------

// The header is drawn and filled by billHeader.js.

// Bank details
document.querySelector("#bankName").value = company.bankDetails.bankName;
document.querySelector("#bankBranch").value = company.bankDetails.branchName;
document.querySelector("#accountNumber").value = company.bankDetails.accountNumber;
document.querySelector("#ifscCode").value = company.bankDetails.ifscCode;

// GST message and disclaimer
document.querySelector("#gstMessage").innerHTML = predefined.billHeader.gstMessage;
document.querySelector("#disclaimer").innerHTML = predefined.oldBill.disclaimer;

// Note
document.querySelector("#note").value = predefined.oldBill.notePrefix + note;

// Remark lines inside the remark box. The box holds two remark lines and then
// the remark itself, so only the first two labels take a line. The third label
// is just the spacer for the remark input and stays empty, otherwise its text
// would be printed a second time next to the remark.
var oldBillRemarkLines = predefined.oldBill.remarkLines || [];
var oldBillRemarkLabels = document.querySelectorAll(".table4 label");
for (var i = 0; i < oldBillRemarkLabels.length; i++) {
  oldBillRemarkLabels[i].innerHTML =
    i < 2 && oldBillRemarkLines[i] !== undefined ? oldBillRemarkLines[i] : "";
}

// The remark is printed once, in the remark input: the remark chosen while
// generating the bill, or the third remark line as its default.
var oldBillSavedRemark = localStorage.getItem("remark");
document.querySelector("#remark").value =
  oldBillSavedRemark
    ? oldBillSavedRemark
    : oldBillRemarkLines[2] !== undefined
    ? oldBillRemarkLines[2]
    : "";
