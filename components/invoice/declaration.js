// User Validation
var currentUser = localStorage.getItem("currentUser");

if (!currentUser) {
  location.href = "../login/login.html";
}

// Everything printed by the declaration comes from declaration_details, which
// data.js declares and the "Manage Predefined Information" page can edit
// (data/predefined.js applies the saved values before this file runs).
function fillDeclarationClass(className, value) {
  const elements = document.getElementsByClassName(className);
  for (var i = 0; i < elements.length; i++) {
    elements[i].innerHTML = value || "";
  }
}

fillDeclarationClass("name", declaration_details.name);
fillDeclarationClass("company", declaration_details.company);
fillDeclarationClass("address", declaration_details.address);
fillDeclarationClass("pan", declaration_details.pan);
fillDeclarationClass("financial_year", declaration_details.financial_year);

//---------------------------------------
// Income tax act quoted in the declaration (editable from the management page)
fillDeclarationClass("declarationSubject", declaration_details.subject);
fillDeclarationClass("actTitle", declaration_details.actTitle);
fillDeclarationClass("actSubSection", declaration_details.actSubSection);
fillDeclarationClass("actSection", declaration_details.actSection);
fillDeclarationClass("actName", declaration_details.actName);
