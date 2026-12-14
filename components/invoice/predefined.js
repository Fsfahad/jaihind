//------------------------------------------------------------------------------
// Management page for all predefined information used across the pages and the
// New / Old / System / Offline bill formats.
//
// Everything is read from localStorage through loadPredefinedData() (see
// ../../data/predefined.js) and written back with savePredefinedData(), so the
// bill pages automatically use the edited values.
//------------------------------------------------------------------------------

// Access guard, same as the other invoice pages.
var currentUser = localStorage.getItem("currentUser");
if (!currentUser) {
  location.href = "../login/login.html";
} else {
  var userLabel = document.querySelector("#user");
  if (userLabel) userLabel.textContent = currentUser;
}

//------------------------------------------------------------------------------
// Field configuration - one section per page / bill format.
//------------------------------------------------------------------------------

// Fields always held in capitals: their value is printed in capitals on the
// bill, so the letter typed here is a capital as well.
const UPPER_CASE_PATHS = ["company.subjectTo"];

const companyFields = [
  { path: "company.name", label: "Company Name" },
  { path: "company.agent", label: "Agent / Tagline" },
  { path: "company.pan", label: "PAN No." },
  { path: "company.gstIn", label: "GSTIN" },
  { path: "company.eamil", label: "Email" },
  { path: "company.expressService", label: "Express Service To" },
  { path: "company.subjectTo", label: "Subject To Jurisdiction" },
  { path: "company.currentAddress", label: "Head Office Address", type: "textarea" },
  { path: "company.currentContacts", label: "Contact Numbers", type: "textarea" },
];

const bankFields = [
  { path: "company.bankDetails.bankName", label: "Bank Name" },
  { path: "company.bankDetails.branchName", label: "Bank Branch" },
  { path: "company.bankDetails.accountNumber", label: "Account Number" },
  { path: "company.bankDetails.ifscCode", label: "IFSC Code" },
];

const headerFields = [
  { path: "billHeader.gstIn", label: "GSTIN Line (Old / System bill)" },
  { path: "company.pan", label: "PAN No. (every bill)" },
  { path: "company.eamil", label: "Email (every bill)" },
  { path: "company.expressService", label: "Express Service To (every bill)" },
  { path: "billHeader.gstMessage", label: "GST Message (Old / System / Offline bill)" },
];

const branchList = {
  path: "company.branchOffice",
  title: "Branch Offices",
  itemFields: [
    { key: "name", label: "Branch Name" },
    { key: "contactDetails", label: "Contact Details" },
  ],
  newItem: { name: "", contactDetails: "" },
};

const remarkList = {
  path: "remarks",
  title: "Remark Options (dropdown on the generate bill page)",
  stringItem: true,
  newItem: "",
};

const companySharedFields = [
  { path: "company.name", label: "Company Name" },
  { path: "company.agent", label: "Agent / Tagline" },
  { path: "company.subjectTo", label: "Subject To Jurisdiction" },
];

const predefinedSections = [
  {
    id: "oldBill",
    title: "Cotton LR",
    icon: "🚚",
    description:
      "Everything printed by the Cotton LR bill (oldBill.html), including its truck mark, logo and signature image.",
    images: [
      {
        path: "oldBill.truck",
        label: "Truck / Symbol Image",
        hint: "Small mark printed next to the company logo.",
      },
      {
        path: "oldBill.logo",
        label: "Company Logo",
        hint: "Main logo shown in the bill header.",
      },
      {
        path: "oldBill.signature",
        label: "Signature Image",
        hint: "Signed by Jai Hind Transport, bottom of the bill.",
      },
    ],
    fields: companySharedFields.concat(bankFields, headerFields, [
      { path: "oldBill.notePrefix", label: "Note Prefix" },
      { path: "note", label: "Note Text" },
      { path: "oldBill.disclaimer", label: "Disclaimer", type: "textarea" },
      { path: "defaultValue", label: "Default Value For Empty Fields" },
    ]),
    lists: [
      {
        path: "oldBill.remarkLines",
        title: "Remark Lines (three lines inside the remark box)",
        stringItem: true,
        newItem: "",
      },
      remarkList,
    ],
  },
  {
    id: "offlineBill",
    title: "Offline Bill",
    icon: "📄",
    description:
      "Everything printed by the Offline Bill format (offlineBill.html), including its truck mark, logo and signature.",
    images: [
      {
        path: "offlineBill.truck",
        label: "Truck / Symbol Image",
        hint: "Small mark printed next to the company logo.",
      },
      {
        path: "offlineBill.logo",
        label: "Company Logo",
        hint: "Main logo shown in the bill header.",
      },
      {
        path: "offlineBill.signature",
        label: "Signature Image",
        hint: "Signed by Jai Hind Transport, bottom of the bill.",
      },
    ],
    fields: [
      { path: "company.name", label: "Company Name" },
      { path: "company.agent", label: "Agent / Tagline" },
      { path: "company.subjectTo", label: "Subject To Jurisdiction" },
      { path: "offlineBill.gstIn", label: "GSTIN Line" },
      { path: "company.pan", label: "PAN No." },
      { path: "company.eamil", label: "Email" },
      { path: "company.expressService", label: "Express Service To" },
      { path: "company.currentAddress", label: "Head Office Address", type: "textarea" },
      { path: "company.currentContacts", label: "Contact Numbers", type: "textarea" },
      { path: "billHeader.gstMessage", label: "GST Message" },
      { path: "offlineBill.notePrefix", label: "Note Prefix" },
      { path: "note", label: "Note Text" },
      { path: "offlineBill.disclaimer", label: "Disclaimer", type: "textarea" },
    ].concat(bankFields),
    lists: [branchList],
  },
  {
    id: "declaration",
    title: "Declaration",
    icon: "✍️",
    description:
      "Proprietor details, the income tax act quoted in the declaration, and its header, PAN card and signature images.",
    images: [
      {
        path: "declaration.header",
        label: "Header Image",
        hint: "Letter head printed at the top of the declaration.",
      },
      {
        path: "declaration.panCard",
        label: "PAN Card Image",
        hint: "Photocopy of the PAN card attached to the declaration.",
      },
      {
        path: "declaration.signature",
        label: "Signature Image",
        hint: "Proprietor signature printed above the address.",
      },
    ],
    fields: [
      { path: "declaration.name", label: "Proprietor Name" },
      { path: "declaration.company", label: "Company Name" },
      { path: "declaration.pan", label: "PAN No." },
      { path: "declaration.financial_year", label: "Financial Year" },
      { path: "declaration.address", label: "Signature Address", type: "textarea" },
      { path: "declaration.subject", label: "Subject (printed after Sub:-)" },
      { path: "declaration.actTitle", label: "Act Title (first mention)" },
      { path: "declaration.actSection", label: "Act Section" },
      { path: "declaration.actSubSection", label: "Act Sub Section" },
      { path: "declaration.actName", label: "Act Name" },
    ],
    lists: [],
  },
  {
    id: "notes",
    title: "Remarks & Note",
    icon: "🗒️",
    description:
      "Note text, the fallback shown for empty fields and the remark dropdown options used by every bill format.",
    fields: [
      { path: "note", label: "Note" },
      { path: "defaultValue", label: "Default Value For Empty Fields" },
    ],
    lists: [remarkList],
  },
  {
    id: "billOptions",
    title: "Bill Display Options",
    icon: "⚙️",
    description:
      "What the bill header prints: the QR code, the GSTIN line, an extra GSTIN line and the GST Payable By line. The switches apply to every bill format.",
    images: [
      {
        path: "billHeader.qr",
        label: "JH QR Code (bill header)",
        hint:
          "Printed between the company name and the branch office table. Its height follows that table and the width follows the picture, so a square PNG fits best. Change the picture here; the size stays as set.",
      },
    ],
    fields: [
      {
        path: "billHeader.showGstIn",
        label: "Show the GSTIN line on the bills",
        type: "checkbox",
        checkboxLabel: "Show GSTIN (only when a GSTIN number is entered)",
      },
      {
        path: "billHeader.gstInCustom",
        label: "Extra editable GSTIN line (printed under the GSTIN, empty to hide)",
      },
      {
        path: "billHeader.showGstPayable",
        label: "Show the GST Payable By line",
        type: "checkbox",
        checkboxLabel: 'Show "GST Payable By : Consignor/Consignee"',
      },
    ],
    lists: [],
  },
  {
    id: "signature",
    title: "Signature & Note",
    icon: "✍️",
    description:
      "Choose how the signature is shown and edit the note printed with it on every bill that shows a signature.",
    images: [
      {
        path: "oldBill.signature",
        label: "Cotton LR Signature Image",
        hint: "Used when \"Signature Image\" mode is selected for the old bill format.",
      },
      {
        path: "offlineBill.signature",
        label: "Offline Bill Signature Image",
        hint: "Used when \"Signature Image\" mode is selected for the offline bill format.",
      },
    ],
    fields: [
      {
        path: "billHeader.signatureType",
        label: "Signature mode",
        type: "select",
        options: [
          { value: "computer", label: "Computer Generated Signature" },
          { value: "image", label: "Signature Image" },
        ],
      },
      {
        path: "billHeader.signatureLine",
        label: "Digital signature line",
        hint: "Printed in bold italic directly below the signature image.",
      },
      {
        path: "billHeader.signatureMessage",
        label: "Signature note (printed below the signature)",
        hint: "Editable anytime; printed below the digital signature line on old/offline bills.",
      },
      {
        path: "billHeader.signatureMode",
        label: "Note message (printed below the signature)",
        type: "select",
        options: [
          {
            value: "default",
            label: "This is a computer generated L.R, hence no signature required.",
          },
          { value: "custom", label: "Custom text (typed below)" },
        ],
      },
      {
        path: "billHeader.signatureCustomText",
        label: "Custom signature note",
      },
    ],
    lists: [],
  },
  {
    id: "customers",
    title: "Customers",
    icon: "👥",
    description:
      "Consignor / consignee suggestions shown while generating a bill. Empty entries are hidden here.",
    fields: [],
    lists: [
      {
        path: "customers",
        title: "Customer List",
        itemFields: [
          { key: "name", label: "Customer Name" },
          { key: "address", label: "Customer Address", type: "textarea" },
        ],
        newItem: { name: "", address: "" },
      },
    ],
  },
  {
    id: "locations",
    title: "Locations",
    icon: "📍",
    description: "From / To suggestions shown while generating a bill.",
    fields: [],
    lists: [{ path: "locations", title: "Locations", stringItem: true, newItem: "" }],
  },
];

//------------------------------------------------------------------------------
// Working copy and generic helpers.
//------------------------------------------------------------------------------

const workingData = loadPredefinedData();
var activeSectionId = predefinedSections[0].id;
var hasUnsavedChanges = false;

function getByPath(obj, path) {
  return path.split(".").reduce(function (acc, key) {
    return acc === undefined || acc === null ? acc : acc[key];
  }, obj);
}

function setByPath(obj, path, value) {
  const keys = path.split(".");
  var target = obj;
  for (var i = 0; i < keys.length - 1; i++) {
    if (target[keys[i]] === undefined || target[keys[i]] === null) {
      target[keys[i]] = {};
    }
    target = target[keys[i]];
  }
  target[keys[keys.length - 1]] = value;
}

// Reads every input currently on screen into the working copy.
function collectSection() {
  const inputs = document.querySelectorAll("#sectionContent [data-path]");
  for (var i = 0; i < inputs.length; i++) {
    const input = inputs[i];
    setByPath(
      workingData,
      input.dataset.path,
      input.dataset.boolean === "1" ? input.checked : input.value
    );
  }
}

function showStatus(message, isError) {
  const status = document.querySelector("#status");
  if (!status) return;
  status.textContent = message;
  status.classList.remove("d-none", "mi-status-error");
  if (isError) status.classList.add("mi-status-error");
  clearTimeout(showStatus.timer);
  showStatus.timer = setTimeout(function () {
    status.classList.add("d-none");
  }, 3500);
}

function markChanged() {
  if (hasUnsavedChanges) return;
  hasUnsavedChanges = true;
  const bar = document.querySelector(".mi-savebar");
  if (bar) bar.classList.add("mi-has-changes");
}

function saveWorkingData(message) {
  collectSection();
  try {
    savePredefinedData(workingData);
  } catch (e) {
    showStatus(
      "These images are too large to store. Use smaller images and try again.",
      true
    );
    return false;
  }
  hasUnsavedChanges = false;
  const bar = document.querySelector(".mi-savebar");
  if (bar) bar.classList.remove("mi-has-changes");
  showStatus(message || "Saved. The bill pages will use these values.");
  refreshPreview();
  return true;
}

function resetAllPredefined() {
  if (
    !confirm(
      "Reset ALL predefined information, including uploaded images, back to the original values? All your edits will be lost."
    )
  ) {
    return;
  }
  resetPredefinedData();
  location.reload();
}

window.addEventListener("beforeunload", function (event) {
  if (!hasUnsavedChanges) return;
  event.preventDefault();
  event.returnValue = "";
});

//------------------------------------------------------------------------------
// Image handling.
//------------------------------------------------------------------------------

// Reduces the size of large uploads so they fit comfortably in localStorage.
// A slot's own limit comes from the upload size map below, so the truck stays
// the size it used to be (a small mark) no matter how big its file is.
const imageUploadSize = {
  truck: { maxWidth: 400, maxHeight: 400 },
  logo: { maxWidth: 800, maxHeight: 800 },
  signature: { maxWidth: 800, maxHeight: 800 },
  qr: { maxWidth: 800, maxHeight: 800 },
};

function uploadSizeFor(path) {
  const slot = String(path || "").split(".").pop() || "";
  return imageUploadSize[slot] || { maxWidth: 1200, maxHeight: 1200 };
}

function shrinkImage(dataUrl, maxWidth, maxHeight) {
  maxWidth = maxWidth || 1200;
  maxHeight = maxHeight || 1200;
  return new Promise(function (resolve) {
    const image = new Image();
    image.onload = function () {
      // If the image is already within limits, just resolve with the original
      if (image.width <= maxWidth && image.height <= maxHeight) {
        resolve(dataUrl);
        return;
      }
      // Scale down the image
      const scale = Math.min(maxWidth / image.width, maxHeight / image.height);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      try {
        // Always export as JPEG for smallest size
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      } catch (e) {
        resolve(dataUrl);
      }
    };
    image.onerror = function () {
      resolve(dataUrl);
    };
    image.src = dataUrl;
  });
}

// Reads the chosen file, scales it down to the slot's own limit (so a large
// truck picture still saves) and stores the picture right away.
function readAndUpload(option, file, onDone) {
  const size = uploadSizeFor(option.path);
  const reader = new FileReader();
  reader.onload = function () {
    shrinkImage(reader.result, size.maxWidth, size.maxHeight).then(function (dataUrl) {
      setImageValue(option, dataUrl);
      if (typeof onDone === "function") onDone();
      saveWorkingData(option.label + " updated.");
    });
  };
  reader.onerror = function () {
    showStatus("Could not read that picture. Try another file.", true);
  };
  reader.readAsDataURL(file);
}

function setImageValue(option, dataUrl) {
  collectSection();
  setByPath(workingData.images, option.path, dataUrl);
  // Saved here as well, so a picture is never lost when the customer closes
  // the page, and Reset puts back exactly the value the save keeps.
  saveWorkingData(option.label + " updated.");
}

function createImageCard(option) {
  const card = document.createElement("div");
  card.className = "mi-image-card";

  const preview = document.createElement("div");
  preview.className = "mi-image-preview";
  const previewImg = document.createElement("img");
  previewImg.alt = option.label;
  preview.appendChild(previewImg);
  card.appendChild(preview);

  const meta = document.createElement("div");
  meta.className = "mi-image-meta";
  const title = document.createElement("h4");
  title.textContent = option.label;
  const hint = document.createElement("p");
  hint.textContent = option.hint || "";
  meta.appendChild(title);
  meta.appendChild(hint);
  card.appendChild(meta);

  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "image/*";
  card.appendChild(fileInput);

  const actions = document.createElement("div");
  actions.className = "mi-image-actions";

  const uploadBtn = document.createElement("button");
  uploadBtn.type = "button";
  uploadBtn.className = "mi-btn mi-btn-soft";
  uploadBtn.textContent = "Change Image";
  uploadBtn.addEventListener("click", function () {
    fileInput.click();
  });
  actions.appendChild(uploadBtn);

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "mi-btn mi-btn-danger";
  resetBtn.textContent = "Reset";
  resetBtn.addEventListener("click", function () {
    setImageValue(option, getByPath(predefinedDefaults.images, option.path));
    refresh();
  });
  actions.appendChild(resetBtn);
  card.appendChild(actions);

  function refresh() {
    const current = getByPath(workingData.images, option.path);
    previewImg.src = current || getByPath(predefinedDefaults.images, option.path);
    const isCustom =
      current && current !== getByPath(predefinedDefaults.images, option.path);
    resetBtn.disabled = !isCustom;
  }

  fileInput.addEventListener("change", function () {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      showStatus("Please choose an image file.", true);
      return;
    }
    readAndUpload(option, file, refresh);
    fileInput.value = "";
  });

  // Drag and drop straight onto the preview.
  ["dragenter", "dragover"].forEach(function (name) {
    card.addEventListener(name, function (event) {
      event.preventDefault();
      card.classList.add("mi-dragging");
    });
  });
  ["dragleave", "drop"].forEach(function (name) {
    card.addEventListener(name, function (event) {
      event.preventDefault();
      card.classList.remove("mi-dragging");
    });
  });
  card.addEventListener("drop", function (event) {
    const file = event.dataTransfer && event.dataTransfer.files[0];
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      showStatus("Please drop an image file.", true);
      return;
    }
    readAndUpload(option, file, refresh);
  });

  refresh();
  return card;
}

function createImagesCard(section) {
  const card = document.createElement("div");
  card.className = "mi-card";

  const titleRow = document.createElement("div");
  titleRow.className = "mi-card-title";
  const title = document.createElement("h3");
  title.textContent = "Images";
  const note = document.createElement("span");
  note.textContent = "Click Change Image or drop a file on a box";
  titleRow.appendChild(title);
  titleRow.appendChild(note);
  card.appendChild(titleRow);

  const grid = document.createElement("div");
  grid.className = "mi-images-grid";
  section.images.forEach(function (option) {
    grid.appendChild(createImageCard(option));
  });
  card.appendChild(grid);

  return card;
}

//------------------------------------------------------------------------------
// Rendering.
//------------------------------------------------------------------------------

function renderTabs() {
  const tabs = document.querySelector("#sectionTabs");
  tabs.innerHTML = "";
  predefinedSections.forEach(function (section) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mi-tab" + (section.id === activeSectionId ? " active" : "");

    const icon = document.createElement("span");
    icon.className = "mi-tab-icon";
    icon.textContent = section.icon || "•";
    btn.appendChild(icon);

    const label = document.createElement("span");
    label.textContent = section.title;
    btn.appendChild(label);

    btn.addEventListener("click", function () {
      collectSection();
      activeSectionId = section.id;
      renderTabs();
      renderSection();
    });
    tabs.appendChild(btn);
  });
}

function createField(field) {
  const wrapper = document.createElement("div");
  wrapper.className = "mi-field";

  const head = document.createElement("div");
  head.className = "mi-field-head";

  const label = document.createElement("label");
  label.textContent = field.label;
  head.appendChild(label);
  wrapper.appendChild(head);

  const current = getByPath(workingData, field.path);

  // On / off switch for the bill display options.
  if (field.type === "checkbox") {
    const checkWrap = document.createElement("div");
    checkWrap.className = "form-check";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.className = "form-check-input";
    input.id = "field-" + field.path;
    input.dataset.path = field.path;
    input.dataset.boolean = "1";
    input.checked =
      current === undefined ? true : current === true || current === "true";
    input.addEventListener("change", function () {
      setByPath(workingData, field.path, input.checked);
      markChanged();
    });

    const checkLabel = document.createElement("label");
    checkLabel.className = "form-check-label";
    checkLabel.htmlFor = input.id;
    checkLabel.textContent = field.checkboxLabel || "Enabled";

    checkWrap.appendChild(input);
    checkWrap.appendChild(checkLabel);
    wrapper.appendChild(checkWrap);
    return wrapper;
  }

  // Dropdown of fixed choices, e.g. the default or the custom signature note.
  if (field.type === "select") {
    const select = document.createElement("select");
    select.className = "form-select";
    select.dataset.path = field.path;

    (field.options || []).forEach(function (option) {
      const item = document.createElement("option");
      item.value = option.value;
      item.textContent = option.label;
      select.appendChild(item);
    });
    const firstOption = (field.options || [])[0];
    select.value = current || (firstOption ? firstOption.value : "");
    select.addEventListener("change", function () {
      setByPath(workingData, field.path, select.value);
      markChanged();
    });
    wrapper.appendChild(select);
    return wrapper;
  }

  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.className = "mi-clear";
  clearBtn.textContent = "Clear";
  head.appendChild(clearBtn);

  const input = document.createElement(field.type === "textarea" ? "textarea" : "input");
  input.className = "form-control";
  if (field.type === "textarea") input.rows = 2;
  input.dataset.path = field.path;
  input.value = current || "";
  // The jurisdiction is printed in capitals, so it is typed in capitals too.
  if (UPPER_CASE_PATHS.indexOf(field.path) !== -1) {
    input.value = input.value.toUpperCase();
  }
  input.addEventListener("input", function () {
    if (UPPER_CASE_PATHS.indexOf(field.path) !== -1) {
      // Only the case changes, so the caret can go back where it was.
      const start = input.selectionStart;
      const end = input.selectionEnd;
      const upper = input.value.toUpperCase();
      if (upper !== input.value) {
        input.value = upper;
        try {
          input.setSelectionRange(start, end);
        } catch (error) {
          /* a text field always has a caret; this is only a safety net */
        }
      }
    }
    setByPath(workingData, field.path, input.value);
    markChanged();
  });
  clearBtn.addEventListener("click", function () {
    collectSection();
    setByPath(workingData, field.path, "");
    input.value = "";
    saveWorkingData('"' + field.label + '" cleared.');
  });
  wrapper.appendChild(input);

  return wrapper;
}

function createListItem(list, item, index) {
  const row = document.createElement("div");
  row.className = "mi-list-item";

  const body = document.createElement("div");
  body.className = "mi-list-item-body";

  if (list.stringItem) {
    const input = document.createElement("input");
    input.className = "form-control";
    input.value = item || "";
    input.dataset.path = list.path + "." + index;
    input.addEventListener("input", markChanged);
    body.appendChild(input);
  } else {
    list.itemFields.forEach(function (field) {
      const group = document.createElement("div");
      const label = document.createElement("label");
      label.className = "mi-field-head mb-1";
      label.textContent = field.label;
      group.appendChild(label);

      const input = document.createElement(
        field.type === "textarea" ? "textarea" : "input"
      );
      input.className = "form-control";
      if (field.type === "textarea") input.rows = 2;
      input.dataset.path = list.path + "." + index + "." + field.key;
      input.value = (item && item[field.key]) || "";
      input.addEventListener("input", markChanged);
      group.appendChild(input);
      body.appendChild(group);
    });
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "mi-icon-btn";
  deleteBtn.title = "Delete this item";
  deleteBtn.setAttribute("aria-label", "Delete this item");
  deleteBtn.textContent = "✕";
  deleteBtn.addEventListener("click", function () {
    collectSection();
    const items = getByPath(workingData, list.path) || [];
    items.splice(index, 1);
    setByPath(workingData, list.path, items);
    // Re-draw first: saving reads the rows on screen again, so the deleted row
    // must be gone from the page before the save runs.
    renderSection();
    saveWorkingData("Item deleted.");
  });

  row.appendChild(body);
  row.appendChild(deleteBtn);
  return row;
}

// Lists of objects (customers, branch offices) are cleaned of empty rows once
// per page load. Doing it only once keeps a row added with "Add New" on
// screen while it is still empty and being filled in.
var compactedListPaths = {};

function createList(list) {
  const wrapper = document.createElement("div");
  wrapper.className = "mi-list";

  const header = document.createElement("div");
  header.className = "mi-list-head";

  const title = document.createElement("h4");
  title.textContent = list.title;
  header.appendChild(title);

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "mi-btn mi-btn-soft";
  addBtn.textContent = "+ Add New";
  addBtn.addEventListener("click", function () {
    collectSection();
    const items = getByPath(workingData, list.path) || [];
    items.push(list.stringItem ? "" : JSON.parse(JSON.stringify(list.newItem)));
    setByPath(workingData, list.path, items);
    saveWorkingData("New item added.");
    renderSection();
  });
  header.appendChild(addBtn);
  wrapper.appendChild(header);

  const items = getByPath(workingData, list.path) || [];
  var shown = 0;

  // Empty rows are dropped from the list instead of being hidden, so a row
  // added with "Add New" is always visible and can be filled in.
  if (!list.stringItem) {
    const hasContent = function (item) {
      return Object.keys(item || {}).some(function (key) {
        return String(item[key] || "").trim() !== "";
      });
    };

    if (!compactedListPaths[list.path]) {
      compactedListPaths[list.path] = true;
      const kept = items.filter(hasContent);
      if (kept.length !== items.length) {
        setByPath(workingData, list.path, kept);
      }
    }
  }

  (getByPath(workingData, list.path) || []).forEach(function (item, index) {
    wrapper.appendChild(createListItem(list, item, index));
    shown++;
  });

  if (!shown) {
    const empty = document.createElement("p");
    empty.className = "mi-list-empty";
    empty.textContent = 'No items yet. Use "Add New" to create one.';
    wrapper.appendChild(empty);
  }

  return wrapper;
}

function createFieldsCard(section) {
  const card = document.createElement("div");
  card.className = "mi-card";

  const titleRow = document.createElement("div");
  titleRow.className = "mi-card-title";
  const title = document.createElement("h3");
  title.textContent = "Text & Values";
  titleRow.appendChild(title);
  card.appendChild(titleRow);

  const grid = document.createElement("div");
  grid.className = "row";
  section.fields.forEach(function (field) {
    const col = document.createElement("div");
    col.className = "col-md-6";
    col.appendChild(createField(field));
    grid.appendChild(col);
  });
  card.appendChild(grid);

  return card;
}

function createSaveBar() {
  const bar = document.createElement("div");
  bar.className = "mi-savebar" + (hasUnsavedChanges ? " mi-has-changes" : "");

  const note = document.createElement("p");
  note.textContent = "Saved values are used by every bill the next time it opens.";
  bar.appendChild(note);

  const actions = document.createElement("div");
  actions.className = "d-flex align-items-center gap-2";

  const chip = document.createElement("span");
  chip.className = "mi-dirty-chip";
  chip.textContent = "Unsaved changes";
  actions.appendChild(chip);

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "mi-btn mi-btn-primary";
  saveBtn.textContent = "Save Changes";
  saveBtn.addEventListener("click", function () {
    saveWorkingData("Saved. The bill pages will use these values.");
  });
  actions.appendChild(saveBtn);

  bar.appendChild(actions);
  return bar;
}

function renderSection() {
  const section = predefinedSections.find(function (s) {
    return s.id === activeSectionId;
  });
  const content = document.querySelector("#sectionContent");
  content.innerHTML = "";

  const head = document.createElement("div");
  head.className = "mi-section-head";
  const icon = document.createElement("div");
  icon.className = "mi-section-icon";
  icon.textContent = section.icon || "•";
  const text = document.createElement("div");
  const heading = document.createElement("h2");
  heading.textContent = section.title;
  const description = document.createElement("p");
  description.textContent = section.description;
  text.appendChild(heading);
  text.appendChild(description);
  head.appendChild(icon);
  head.appendChild(text);
  content.appendChild(head);

  if (section.fields.length) {
    content.appendChild(createFieldsCard(section));
  }

  if (section.images && section.images.length) {
    content.appendChild(createImagesCard(section));
  }

  if (section.lists.length) {
    const listCard = document.createElement("div");
    listCard.className = "mi-card";
    section.lists.forEach(function (list) {
      listCard.appendChild(createList(list));
    });
    content.appendChild(listCard);
  }

  content.appendChild(createSaveBar());
  updatePreview();
}

//------------------------------------------------------------------------------
// Bill preview panel
// Shows the format of the section being edited with the saved values, so the
// effect of a change can be checked right below the form.
//------------------------------------------------------------------------------

var previewFrame = document.getElementById("previewFrame");
var previewStage = document.getElementById("previewStage");
var previewWidth = 1240;
var previewHeight = 900;
var previewCurrentFormat = "";

var previewFormatBySection = {
  oldBill: "old",
  offlineBill: "offline",
  declaration: "declaration",
  signature: "old",
};

var previewFiles = {
  old: "./oldBill.html?preview=1",
  offline: "./offlineBill.html?preview=1",
  declaration: "./declaration.html",
  new: "./bill.html?preview=1",
};

function previewFormat() {
  return previewFormatBySection[activeSectionId] || "new";
}

function previewBillData() {
  function stored(key, fallback) {
    var value = localStorage.getItem(key);
    return value === null || value === "" ? fallback : value;
  }

  var empty = predefined.defaultValue || "----";

  return {
    billNumber: stored("billNumber", "0001"),
    billDate: stored("billDate", new Date().toISOString().slice(0, 10)),
    lorryNumber: stored("lorryNumber", empty),
    lorryOwnerName: stored("lorryOwnerName", empty),
    driverName: stored("driverName", empty),
    dlNumber: stored("dlNumber", empty),
    shipFrom: stored("shipFrom", empty),
    shipTo: stored("shipTo", empty),
    consignor: stored("consignor", empty),
    consignorAddress: stored("consignorAddress", empty),
    consignee: stored("consignee", empty),
    consigneeAddress: stored("consigneeAddress", empty),
    numberBales: stored("numberBales", "0"),
    quality: stored("quality", empty),
    weight: stored("weight", empty),
    rate: stored("rate", "0"),
    advancePay: stored("advancePay", "0"),
    totalPayable: stored("totalPayable", "0"),
    prNumber: stored("prNumber", empty),
    pMark: stored("pMark", empty),
    lotnumber: stored("lotnumber", empty),
    invoiceNumber: stored("invoiceNumber", empty),
    remark: stored("remark", empty),
    note: stored("note", note),
  };
}

function sendPreview() {
  if (!previewFrame || !previewFrame.contentWindow) return;
  previewFrame.contentWindow.postMessage(
    { type: "sils:bill-preview", data: previewBillData() },
    "*"
  );
}

function fitPreview() {
  if (!previewStage || !previewFrame) return;
  var scale = Math.min(
    1,
    (previewStage.clientWidth || previewWidth) / previewWidth
  );
  previewFrame.style.transform = "scale(" + scale + ")";
  previewStage.style.height = Math.round(previewHeight * scale) + "px";
}

function measurePreview() {
  try {
    var doc = previewFrame.contentDocument;
    if (doc && doc.body) previewHeight = Math.max(700, doc.body.scrollHeight);
  } catch (error) {
    /* keep the fallback height if the frame cannot be measured */
  }
  previewFrame.style.height = previewHeight + "px";
  fitPreview();
}

function loadPreview(force) {
  if (!previewFrame) return;
  var format = previewFormat();
  if (!force && format === previewCurrentFormat) return;
  previewCurrentFormat = format;
  previewHeight = 900;
  var src = previewFiles[format] || previewFiles.new;
  if (!src) return;
  src += (src.indexOf("?") >= 0 ? "&" : "?") + "t=" + Date.now();
  previewFrame.src = src;
}

function updatePreview() {
  loadPreview(false);
}

function refreshPreview() {
  loadPreview(true);
}

if (previewFrame) {
  previewFrame.addEventListener("load", function () {
    measurePreview();
    sendPreview();
    setTimeout(measurePreview, 500);
  });
}

window.addEventListener("message", function (event) {
  if (!event.data || event.data.type !== "sils:bill-preview-ready") return;
  sendPreview();
});

window.addEventListener("resize", fitPreview);

// The preview panel changes width on its own when the window is resized, so
// follow its size directly and keep the bill scaled inside the panel.
if (previewStage && window.ResizeObserver) {
  new ResizeObserver(fitPreview).observe(previewStage);
}

renderTabs();
renderSection();
