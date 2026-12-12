//------------------------------------------------------------------------------
// Fills every image tagged with data-predefined-image from the predefined store.
// Example: <img data-predefined-image="oldBill.logo" src="../images/logo.png" />
// Loaded after data.js, predefined.js and the page's own script.
//------------------------------------------------------------------------------

(function applyPredefinedImages() {
  const images = document.querySelectorAll("[data-predefined-image]");

  for (var i = 0; i < images.length; i++) {
    const src = getPredefinedImage(images[i].dataset.predefinedImage);

    if (src) {
      images[i].src = src;
      images[i].style.removeProperty("display");
    } else {
      // No picture stored for this slot: drop the old default picture instead
      // of printing it, so the bill shows only what was entered for it.
      // !important is needed because the bill stylesheet sets display on some
      // of these images (for example #billSignature).
      images[i].removeAttribute("src");
      images[i].style.setProperty("display", "none", "important");
    }
  }
})();
