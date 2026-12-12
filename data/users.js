//------------------------------------------------------------------------------
// User store for the login page.
//
// The default users live in login_data.js (this file must be loaded AFTER it).
// Added users and deleted default users are kept in localStorage, and the
// in-memory `users` array is synced with them, so login.js keeps working with
// exactly the same code.
//------------------------------------------------------------------------------

const APP_USERS_KEY = "appUsers";
const REMOVED_USERS_KEY = "removedUsers";

// Snapshot of the users shipped in login_data.js, taken before any change.
const defaultUsersSnapshot = users.map(function (user) {
  return { id: user.id, password: user.password };
});

function readUserList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch (e) {
    return [];
  }
}

function writeUserList(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getAddedUsers() {
  return readUserList(APP_USERS_KEY);
}

function getRemovedUserIds() {
  return readUserList(REMOVED_USERS_KEY);
}

function isDefaultUser(id) {
  return defaultUsersSnapshot.some(function (user) {
    return user.id === id;
  });
}

// Rewrites the `users` array to match the stored additions and deletions.
function syncUsersWithStore() {
  const removedIds = getRemovedUserIds();
  const addedUsers = getAddedUsers();

  for (var i = users.length - 1; i >= 0; i--) {
    const currentId = users[i].id;

    if (isDefaultUser(currentId)) {
      if (removedIds.indexOf(currentId) !== -1) users.splice(i, 1);
      continue;
    }

    const stillAdded = addedUsers.some(function (user) {
      return user.id === currentId;
    });
    if (!stillAdded) users.splice(i, 1);
  }

  defaultUsersSnapshot.forEach(function (user) {
    if (removedIds.indexOf(user.id) !== -1) return;
    const exists = users.some(function (current) {
      return current.id === user.id;
    });
    if (!exists) users.push({ id: user.id, password: user.password });
  });

  addedUsers.forEach(function (user) {
    const existing = users.find(function (current) {
      return current.id === user.id;
    });
    if (existing) {
      existing.password = user.password;
    } else {
      users.push({ id: user.id, password: user.password });
    }
  });
}

// Every user that can sign in, with the information the management page shows.
function getManagedUsers() {
  return users.map(function (user) {
    return { id: user.id, isDefault: isDefaultUser(user.id) };
  });
}

function addAppUser(id, password) {
  const cleanId = String(id || "").trim();
  const cleanPassword = String(password || "");

  if (!cleanId) {
    return { ok: false, message: "Please enter a username." };
  }
  if (!cleanPassword) {
    return { ok: false, message: "Please enter a password." };
  }
  if (/\s/.test(cleanId)) {
    return { ok: false, message: "The username cannot contain spaces." };
  }
  const exists = users.some(function (user) {
    return user.id.toLowerCase() === cleanId.toLowerCase();
  });
  if (exists) {
    return { ok: false, message: 'The user "' + cleanId + '" already exists.' };
  }

  const addedUsers = getAddedUsers();
  addedUsers.push({ id: cleanId, password: cleanPassword });
  writeUserList(APP_USERS_KEY, addedUsers);
  syncUsersWithStore();

  return { ok: true, message: 'User "' + cleanId + '" added.' };
}

function deleteAppUser(id) {
  const addedUsers = getAddedUsers();
  const index = addedUsers.findIndex(function (user) {
    return user.id === id;
  });

  if (index !== -1) {
    addedUsers.splice(index, 1);
    writeUserList(APP_USERS_KEY, addedUsers);
  } else {
    const removedIds = getRemovedUserIds();
    if (removedIds.indexOf(id) === -1) removedIds.push(id);
    writeUserList(REMOVED_USERS_KEY, removedIds);
  }

  syncUsersWithStore();
}

function restoreDefaultUsers() {
  localStorage.removeItem(REMOVED_USERS_KEY);
  syncUsersWithStore();
}

syncUsersWithStore();
