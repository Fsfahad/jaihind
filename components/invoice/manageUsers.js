//------------------------------------------------------------------------------
// Add / delete users for the login page.
// The user list comes from data/login_data.js plus the additions and deletions
// stored in localStorage by ../../data/users.js.
//------------------------------------------------------------------------------

var currentUser = localStorage.getItem("currentUser");
if (!currentUser) {
  location.href = "../login/login.html";
} else {
  var userLabel = document.querySelector("#user");
  if (userLabel) userLabel.textContent = currentUser;
}

function showNote(message, isError) {
  const note = document.querySelector("#formNote");
  if (!note) return;
  note.textContent = message || "";
  note.className = "mi-form-note " + (isError ? "mi-error" : "mi-ok");
}

function renderUsers() {
  const list = document.querySelector("#usersList");
  list.innerHTML = "";

  const managedUsers = getManagedUsers();
  if (!managedUsers.length) {
    const empty = document.createElement("p");
    empty.className = "mi-list-empty";
    empty.textContent = "No users left. Use Restore Default Users to bring the original logins back.";
    list.appendChild(empty);
    return;
  }

  managedUsers.forEach(function (user) {
    const row = document.createElement("div");
    row.className = "mi-user-row";

    const avatar = document.createElement("div");
    avatar.className = "mi-avatar";
    avatar.textContent = user.id.charAt(0);
    row.appendChild(avatar);

    const info = document.createElement("div");
    info.className = "mi-user-info";
    const name = document.createElement("h4");
    name.textContent = user.id;
    const badge = document.createElement("span");
    badge.className = "mi-badge" + (user.isDefault ? "" : " mi-badge-added");
    badge.textContent = user.isDefault ? "Default" : "Added";
    name.appendChild(badge);
    info.appendChild(name);

    const meta = document.createElement("p");
    meta.textContent = user.id === currentUser ? "Currently signed in" : "Can sign in";
    info.appendChild(meta);
    row.appendChild(info);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "mi-icon-btn";
    deleteBtn.title = "Delete user";
    deleteBtn.setAttribute("aria-label", "Delete user " + user.id);
    deleteBtn.textContent = "✕";
    deleteBtn.disabled = user.id === currentUser;
    deleteBtn.style.opacity = user.id === currentUser ? "0.4" : "1";
    deleteBtn.addEventListener("click", function () {
      removeUser(user.id);
    });
    row.appendChild(deleteBtn);

    list.appendChild(row);
  });
}

function removeUser(id) {
  if (id === currentUser) {
    showNote("You cannot delete the user you are signed in as.", true);
    return;
  }
  if (!confirm('Delete the user "' + id + '"? They will not be able to sign in.')) {
    return;
  }
  deleteAppUser(id);
  renderUsers();
  showNote('User "' + id + '" deleted.', false);
}

function restoreUsers() {
  if (!confirm("Bring back every default user that was deleted?")) return;
  restoreDefaultUsers();
  renderUsers();
  showNote("Default users restored.", false);
}

document.querySelector("#addUserForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const usernameInput = document.querySelector("#newUsername");
  const passwordInput = document.querySelector("#newPassword");
  const result = addAppUser(usernameInput.value, passwordInput.value);

  if (!result.ok) {
    showNote(result.message, true);
    return;
  }

  usernameInput.value = "";
  passwordInput.value = "";
  renderUsers();
  showNote(result.message, false);
});

renderUsers();
