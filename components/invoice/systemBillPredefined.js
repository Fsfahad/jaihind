//------------------------------------------------------------------------------
// Applies the editable predefined information to the static fields of the
// SYSTEM bill format (systemBill.html). Loaded after data.js and predefined.js,
// and after the page's own script, so it only fills the predefined values.
//------------------------------------------------------------------------------

// The header is drawn and filled by billHeader.js.

// Bank details
document.querySelector("#accountNumber").value =
  company.bankDetails.accountNumber;
document.querySelector("#ifscCode").value = company.bankDetails.ifscCode;
document.querySelector("#bankBranch").value = company.bankDetails.branchName;
document.querySelector("#bankName").value = company.bankDetails.bankName;

// GST message
document.querySelector("#gstMessage").innerHTML = predefined.billHeader.gstMessage;
