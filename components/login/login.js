//-----------------------------Validating User-------------------------------

localStorage.removeItem("currentUser");

function showLoginMessage(text) {
  var message = document.querySelector("#loginMessage");
  if (message) {
    message.textContent = text;
    message.hidden = false;
  } else {
    alert(text);
  }
}

function hideLoginMessage() {
  var message = document.querySelector("#loginMessage");
  if (message) {
    message.hidden = true;
  }
}

document.querySelectorAll("#username, #password").forEach((input) => {
  input.addEventListener("input", hideLoginMessage);
});

function loginUser() {
  var username = document.querySelector("#username");
  var password = document.querySelector("#password");
  var flag = false;
  //   console.log("value => ", username.value);

  // The user name is not case sensitive, so "shaikh" and "Shaikh" both work.
  // The password must match exactly.
  users.forEach((u) => {
    if (String(u.id).toLowerCase() === username.value.trim().toLowerCase()) {
      if (u.password === password.value) {
        flag = true;
      }
    }
  });

  if (flag) {
    localStorage.setItem("currentUser", username.value);
    location.href = "../invoice/homepage.html";
  } else {
    username.value = "";
    password.value = "";
    showLoginMessage("User does not exist, Incorrect Username and Password!");
    username.focus();
  }
}
