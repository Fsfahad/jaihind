//------------------------------------------------------------------------------
// Casing of the entry fields.
//
// While a bill is being filled in, every word typed into a field starts with a
// capital letter, and the lorry number is always held in capitals. Only the
// first letter of each word is raised: the rest of the word is left as typed,
// so codes, numbers and names that were written in capitals ("D1Z6",
// "KA 38 SS 4949", "M.H") are never re-cased.
//
// The value keeps its length, so the caret stays where it was while typing.
//------------------------------------------------------------------------------

(function () {
  "use strict";

  // Fields always held in capitals (the lorry number on every entry form).
  var UPPER_CASE_IDS = ["lrNumber", "lrNo", "offLrNo"];

  // Fields left exactly as typed: an address or a password-like value must not
  // be re-cased. Add an id here when a new field of that kind is added.
  var AS_TYPED_IDS = ["email", "eamil", "password"];

  function isTextEntry(element) {
    if (!element || !element.tagName) return false;
    if (element.dataset && element.dataset.noCase === "1") return false;
    if (element.tagName === "TEXTAREA") return true;
    if (element.tagName !== "INPUT") return false;

    var type = (element.getAttribute("type") || "text").toLowerCase();
    return type === "text" || type === "search" || type === "tel";
  }

  // A capital for the first letter of every word, the rest left untouched.
  function capitaliseWords(value) {
    return value.replace(
      /(^|[^A-Za-z\u00C0-\u024F])([a-z\u00E0-\u00FF])/g,
      function (match, before, letter) {
        return before + letter.toUpperCase();
      }
    );
  }

  function formatField(element) {
    if (!isTextEntry(element) || element.readOnly || element.disabled) return;
    if (AS_TYPED_IDS.indexOf(element.id) !== -1) return;

    var value = element.value;
    if (!value) return;

    var next =
      UPPER_CASE_IDS.indexOf(element.id) !== -1
        ? value.toUpperCase()
        : capitaliseWords(value);
    if (next === value) return;

    var start = element.selectionStart;
    var end = element.selectionEnd;
    element.value = next;

    // Only the case changed, so the caret can go back exactly where it was.
    if (element === document.activeElement && start !== null && start !== undefined) {
      try {
        element.setSelectionRange(start, end);
      } catch (error) {
        /* a text field always has a caret; this is only a safety net */
      }
    }
  }

  // One listener for every field, including rows added later (branch rows,
  // customer rows) - the event is caught on the document instead of on each
  // input, so nothing has to be re-bound when the page draws new fields.
  document.addEventListener(
    "input",
    function (event) {
      formatField(event.target);
    },
    true
  );

  // A value pasted or picked from the browser autofill is cased on leaving.
  document.addEventListener(
    "blur",
    function (event) {
      formatField(event.target);
    },
    true
  );

  // Fields that already hold a value when the form opens.
  window.addEventListener("load", function () {
    var fields = document.querySelectorAll("form input, form textarea");
    for (var i = 0; i < fields.length; i++) formatField(fields[i]);
  });
})();
