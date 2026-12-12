// User Validation
var currentUser = localStorage.getItem("currentUser");

if (!currentUser) {
  location.href = "../login/login.html";
}

var userLabel = document.querySelector("#user");
if (userLabel && currentUser) {
  userLabel.textContent = currentUser;
}

//----------------------------------------
// Loading Old Bills

// const previosBills = localStorage.getItem("previosBills");
// document.querySelector("#oldBills").innerHTML = previosBills[0];

//===================================================================================
function generateBill() {
  location.href = "./generateBill.html";
}

function generateDeclaration() {
  location.href = "./declaration.html";
}

function logout() {
  localStorage.removeItem("currentUser");
  location.href = "../login/login.html";
}
