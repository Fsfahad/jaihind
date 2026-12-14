//------------------------------------------------------------------------------
// Central store for all predefined information used across the pages and bill
// formats. This file is loaded right after data.js on every page, so the shared
// values declared there (company, note, remarks, declaration_details, customer,
// locations) pick up any edits made on the "Manage Predefined Information" page.
//
// Edits are stored in localStorage under PREDEFINED_STORAGE_KEY. Nothing is
// written until the user saves on the management page, so the defaults from
// data.js keep working exactly as before.
//------------------------------------------------------------------------------

const PREDEFINED_STORAGE_KEY = "predefinedData";

// Pictures that used to ship with the old SHARP version and were deleted from
// the project. A stored value pointing at one of them is ignored, so the old
// logo / letterhead / PAN copy can never appear again.
const RETIRED_IMAGE_PATHS = [
  "../images/header_declaration.jpg",
  "../images/pancard_declaration.jpg",
  "../images/logo.png",
  "../images/sharp_sign_new.png",
  "../images/SharpQR.png",
  "../images/driver_sign.jpg",
  // The old lorry picture of the offline bill. The current one is jh-truck.png.
  "../images/offline_truck.jpg",
];

// Name of the previous proprietor, which used to be the default. A saved copy
// of it is dropped as well so the old name cannot come back.
const RETIRED_DECLARATION_NAME = "JAMIR HAMJA SHAIKH";

// PAN numbers that belonged to the old data. A saved copy is replaced by the
// current company PAN, which is the one printed on the bills.
const RETIRED_PANS = ["PBAPS2894L"];

// Email address of the previous firm (SOUTH INDIA LORRY SUPPLIER). A saved
// copy is replaced by the current company email, so that old address can never
// be printed on a bill or the declaration again.
const RETIRED_EMAILS = ["jaihindtrasport8888@GMAIL.COM"];

// Head office addresses of the old data (the Bidar office). A saved copy is
// replaced by the current head office address, so the old one cannot print.
const RETIRED_ADDRESS_PATTERN = /\bBIDAR\b/i;

// Original values (captured from data.js, which is loaded before this file).
const predefinedDefaults = {
  note: note,
  defaultValue: defaultValue,
  remarks: JSON.parse(JSON.stringify(remarks)),
  company: JSON.parse(JSON.stringify(company)),
  declaration: Object.assign(JSON.parse(JSON.stringify(declaration_details)), {
    // Line printed after "Sub:-" on the declaration page.
    subject: "Declaration for non-deduction of tax at source (TDS) under",
    // Text of the income tax act quoted by the declaration page.
    actTitle: "194C (6) of Income Tax Act 1961",
    actSection: "194C",
    actSubSection: "6",
    actName: "INCOME TAX ACT 1961",
  }),
  customers: JSON.parse(JSON.stringify(customer)),
  locations: JSON.parse(JSON.stringify(locations)),

  // Header text shown by the OLD and SYSTEM bill formats.
  billHeader: {
    gstIn: "",
    pan: "PAN No. PBAPS2894L",
    email: "jayhindtransport8888@gmail.com",
    expressService: "EXPRESS SERVICE TO : TAMILNADU",
    gstMessage: "GST Payable by : Consignor/Consignee only",

    // Display switches and the extra line, edited on the predefined page.
    showGstIn: true,
    gstInCustom: "",
    showGstPayable: true,
    signatureMode: "default",
    signatureCustomText: "",
    signatureLine: "",
    signatureMessage: "Authorised Signatory",
    signatureType: "image",
  },

  // Text of the "computer generated" note printed below the signature.
  // The dropdown on the predefined page picks this line or the custom one.
  signatureNote: {
    defaultText:
      "This is a computer generated L.R, hence no signature required.",
  },

  // Static text that only appears in the OLD bill format.
  oldBill: {
    notePrefix: "NOTE : ",
    disclaimer:
      "1. Goods booked at Owner's Risk(Contents not Checked. 2. We are not responssible for any loss of goods caused due to theft, accident, riot, rainwater, etc. or any other damage.",
    remarkLines: ["----", "----", "Transport A/C only."],
  },

  // Static text that only appears in the SYSTEM bill format.
  systemBill: {
    notePrefix: "NOTE: ",
  },

  // Static text that only appears in the OFFLINE bill format.
  offlineBill: {
    gstIn: "GSTIN :29BTOPS9421D1Z6",
    notePrefix: "NOTE : ",
    disclaimer:
      "1. Goods booked at Owner's Risk(Contents not Checked. 2. We are not responssible for any loss of goods caused due to theft, accident, riot, rainwater, etc. or any other damage.",
  },

  // Editable images. Every value is a path to the default picture; an upload
  // replaces it with a data URL, so the default is restored by clearing it.
  images: {
    // The QR code printed in the bill header, between the company name and the
    // branch office table. One picture is used by every bill format.
    billHeader: {
      qr: "../images/jh-qr.png",
    },
    // Only the truck mark ships as a default picture. The old SHARP logo and
    // signature images were removed on purpose: the logo and the signature
    // stay blank until a new picture is uploaded on the Predefined page, and
    // whatever is uploaded there is what the bills print.
    // The old letterhead banner and the old PAN card copy were deleted with
    // the rest of the old (SHARP / previous proprietor) data: they stay blank
    // until a new picture is uploaded on the Predefined page.
    declaration: {
      header: "",
      panCard: "",
      signature: "",
    },
    newBill: {
      truck: "../images/symbol.jpg",
      logo: "",
      signature: "",
    },
    oldBill: {
      truck: "../images/jh-truck.png",
      logo: "",
      signature: "",
    },
    systemBill: {
      truck: "../images/symbol.jpg",
      logo: "",
      signature: "",
    },
    offlineBill: {
      truck: "../images/jh-truck.png",
      logo: "",
      signature: "",
    },
  },
};

function clonePredefined(value) {
  return JSON.parse(JSON.stringify(value));
}

// Returns the default values merged with everything saved on the management page.
function loadPredefinedData() {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(PREDEFINED_STORAGE_KEY)) || {};
  } catch (e) {
    saved = {};
  }

  const data = clonePredefined(predefinedDefaults);
  const objectKeys = [
    "company",
    "declaration",
    "billHeader",
    "signatureNote",
    "oldBill",
    "systemBill",
    "offlineBill",
    "images",
  ];

  Object.keys(saved).forEach((key) => {
    const value = saved[key];

    if (objectKeys.indexOf(key) !== -1) {
      data[key] = Object.assign({}, clonePredefined(predefinedDefaults[key]), value || {});

      if (key === "company") {
        data.company.bankDetails = Object.assign(
          {},
          clonePredefined(predefinedDefaults.company.bankDetails),
          (value && value.bankDetails) || {}
        );
        data.company.branchOffice =
          value && Array.isArray(value.branchOffice)
            ? value.branchOffice
            : clonePredefined(predefinedDefaults.company.branchOffice);
      }

      if (key === "images") {
        Object.keys(predefinedDefaults.images).forEach((group) => {
          data.images[group] = Object.assign(
            {},
            clonePredefined(predefinedDefaults.images[group]),
            (value && value[group]) || {}
          );

          // Pictures that were deleted from the project are dropped here too,
          // so a value saved earlier cannot bring the old picture back.
          // The slot then takes the picture shipped with the app again, which
          // is empty for a picture that has no replacement.
          Object.keys(data.images[group]).forEach((slot) => {
            if (RETIRED_IMAGE_PATHS.indexOf(data.images[group][slot]) !== -1) {
              data.images[group][slot] =
                predefinedDefaults.images[group][slot] || "";
            }
          });
        });
      }
    } else if (value !== undefined && value !== null) {
      data[key] = value;
    }
  });

  // The previous firm's email is dropped from the saved data as well.
  // The Cotton LR bill shows jh-truck.png. A copy of the old lorry picture
  // saved for that bill is replaced by it. Only this slot is changed: the same
  // picture is still the default of the other bill formats.
  if (data.images && data.images.oldBill) {
    const truck = String(data.images.oldBill.truck || "");
    if (/symbol\.jpg$/i.test(truck)) {
      data.images.oldBill.truck = predefinedDefaults.images.oldBill.truck;
    }
  }

  // The old head office address is dropped from the saved data as well.
  if (
    data.company &&
    RETIRED_ADDRESS_PATTERN.test(String(data.company.currentAddress || ""))
  ) {
    data.company.currentAddress = predefinedDefaults.company.currentAddress;
  }

  // The head office address always starts with "H.O", also when a copy saved
  // before that word was added is used.
  if (data.company) {
    const headOfficeAddress = String(data.company.currentAddress || "").trim();
    if (headOfficeAddress) {
      data.company.currentAddress = /^H\.?\s*O\.?\b/i.test(headOfficeAddress)
        ? headOfficeAddress
        : "H.O " + headOfficeAddress;
    }
  }

  const isRetiredEmail = (value) =>
    RETIRED_EMAILS.indexOf(
      String(value || "")
        .replace(/\s/g, "")
        .toUpperCase()
    ) !== -1;

  if (data.company && isRetiredEmail(data.company.eamil)) {
    data.company.eamil = predefinedDefaults.company.eamil;
  }

  if (data.billHeader && isRetiredEmail(data.billHeader.email)) {
    data.billHeader.email = predefinedDefaults.billHeader.email;
  }

  if (data.declaration) {
    if (
      String(data.declaration.name || "").trim().toUpperCase() ===
      RETIRED_DECLARATION_NAME
    ) {
      data.declaration.name = "";
    }

    if (
      RETIRED_PANS.indexOf(
        String(data.declaration.pan || "")
          .replace(/\s/g, "")
          .toUpperCase()
      ) !== -1
    ) {
      data.declaration.pan = predefinedDefaults.declaration.pan;
    }
  }

  return data;
}

function savePredefinedData(data) {
  localStorage.setItem(PREDEFINED_STORAGE_KEY, JSON.stringify(data));
}

function resetPredefinedData() {
  localStorage.removeItem(PREDEFINED_STORAGE_KEY);
}

//------------------------------------------------------------------------------
// Applying the saved values to the globals used by the existing scripts.
//------------------------------------------------------------------------------

const predefined = loadPredefinedData();

(function applyPredefinedData() {
  note = predefined.note;
  defaultValue = predefined.defaultValue;

  Object.assign(company, predefined.company);
  Object.assign(declaration_details, predefined.declaration);

  remarks.length = 0;
  (predefined.remarks || []).forEach((r) => remarks.push(r));

  customer.length = 0;
  (predefined.customers || []).forEach((c) => customer.push(c));

  locations.length = 0;
  (predefined.locations || []).forEach((l) => locations.push(l));
})();

//------------------------------------------------------------------------------
// Image helpers - used by the bill pages and the management page.
// Accepts paths such as "oldBill.logo" or "declaration.signature".
//------------------------------------------------------------------------------

function getPredefinedImage(path) {
  const read = (source) =>
    path.split(".").reduce(function (acc, key) {
      return acc === undefined || acc === null ? acc : acc[key];
    }, source);

  // An empty value is a real answer ("no picture"): it only falls back to the
  // shipped default when nothing at all is stored for that path.
  const saved = read(predefined.images);
  if (typeof saved === "string") return saved;

  const fallback = read(predefinedDefaults.images);
  return typeof fallback === "string" ? fallback : "";
}

//------------------------------------------------------------------------------
// Signature note
// Returns the line printed above the signature of the bills: the original
// "computer generated" text, or the custom text chosen on the predefined page.
//------------------------------------------------------------------------------

// The typed digital signature printed in bold italic under the signature image.
function resolvedSignatureLine() {
  const header = predefined.billHeader || {};
  return String(header.signatureLine || "").trim();
}

// The editable note printed directly below the digital signature line.
function resolvedSignatureMessage() {
  const header = predefined.billHeader || {};
  return String(header.signatureMessage || "").trim();
}

function resolvedSignatureNote() {
  const header = predefined.billHeader || {};
  if (header.signatureMode === "custom") {
    const custom = String(header.signatureCustomText || "").trim();
    if (custom) return custom;
  }
  return (predefined.signatureNote || {}).defaultText || "";
}
