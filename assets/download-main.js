// The Download page (download.html): shows the recommended download for the visitor's platform,
// marks its card ("Your system") and fills its alpha button. Without this script, or on a platform
// it doesn't know (phones, tablets, Chrome OS), the recommended download stays neutral, and the
// rest of the page is as it is.
(function () {
  var page = document.querySelector("[data-download-main]");
  var platform = detectPlatform();
  if (!page || !platform) {
    return;
  }

  // The recommended download: the platform's icon, text and button instead of the neutral ones.
  var hero = page.querySelector(".download-hero");
  Array.prototype.forEach.call(hero.querySelectorAll("[data-platform-show]"), function (element) {
    element.hidden = element.getAttribute("data-platform-show") !== platform;
  });
  hero.setAttribute("aria-labelledby", "hero-" + platform);

  var card = page.querySelector('[data-platform-card="' + platform + '"]');
  if (card) {
    card.classList.add("download-platform-card--yours");
    card.querySelector("[data-platform-pill]").hidden = false;
  }

  var alphaButton = page.querySelector('[data-alpha-platform="' + platform + '"]');
  if (alphaButton) {
    alphaButton.classList.add("download-alpha__button--yours");
  }

  // windows, macos or linux, or null if it can't tell, or the visitor is on a phone or a tablet:
  // the client hints' platform, else navigator.platform, else the user agent.
  function detectPlatform() {
    var userAgent = navigator.userAgent || "";
    if (/Android|iPhone|iPad|iPod|CrOS/i.test(userAgent)) {
      return null;
    }
    var name = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || userAgent;
    if (/android|chrome ?os|chromium ?os|iphone|ipad|ipod/i.test(name)) {
      return null;
    }
    if (/^win|windows/i.test(name)) {
      return "windows";
    }
    if (/^mac|macintosh|mac os/i.test(name)) {
      // iPadOS's Safari says it is a Mac, but has a touch screen.
      return navigator.maxTouchPoints > 1 ? null : "macos";
    }
    if (/linux|x11/i.test(name)) {
      return "linux";
    }
    return null;
  }
})();
