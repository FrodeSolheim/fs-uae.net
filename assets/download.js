// The platforms' download pages (download/windows.html, macos.html, linux.html), the distributions'
// and the development builds': each choice (_includes/download/choices.html), a radiogroup, decides
// which of its variants the page shows: everything with data-variant set to one of its options'
// values (in the steps, and the plugins and the alpha in the side column). A page can have more
// than one choice, with different values (the Linux page's package type and architecture). Without
// this script, a choice is a plain list and the page shows every variant, and what has the class
// download-fallback instead.
//
// A choice with data-detect chooses the option for the visitor's computer where it can tell:
// - "mac-cpu": Apple silicon ("arm") or Intel ("x86"). The user agent can't tell (Safari and Chrome
//   say "Intel" on Apple silicon too), so it asks Chromium's client hints, or else looks at the
//   GPU's name.
// - "linux-cpu": ARM64 ("arm") when the user agent says aarch64 or arm64, or Chromium's client hints
//   say 64-bit ARM (Chrome's user agent says x86_64 on every Linux).
// - "os": "windows", "macos" or "linux" (the development builds' page), as assets/download-main.js
//   finds the platform; nothing on phones, tablets and Chrome OS.
// Otherwise the default (the first option) stays.
//
// The copy buttons of the command blocks (_includes/download/code.html) are shown and work here too.
(function () {
  setUpCopyButtons();

  var page = document.querySelector("[data-download]");
  if (!page) {
    return;
  }
  var groups = Array.prototype.slice.call(page.querySelectorAll("[data-choices]")).map(function (element) {
    return {
      element: element,
      radios: Array.prototype.slice.call(element.querySelectorAll('[role="radio"]')),
      chosenByVisitor: false,
    };
  });
  if (!groups.length) {
    return;
  }
  var variants = page.querySelectorAll("[data-variant]");

  // The chosen value of the choice that has value as an option, or null if none has.
  function chosen(value) {
    for (var i = 0; i < groups.length; i++) {
      var radios = groups[i].radios;
      for (var j = 0; j < radios.length; j++) {
        if (radios[j].getAttribute("data-choice") === value) {
          var checked = groups[i].element.querySelector('[aria-checked="true"]');
          return checked ? checked.getAttribute("data-choice") : null;
        }
      }
    }
    return null;
  }

  function select(group, radio, focus) {
    group.radios.forEach(function (other) {
      var checked = other === radio;
      other.setAttribute("aria-checked", checked ? "true" : "false");
      other.tabIndex = checked ? 0 : -1;
    });
    Array.prototype.forEach.call(variants, function (variant) {
      var value = variant.getAttribute("data-variant");
      var current = chosen(value);
      if (current !== null) {
        variant.hidden = current !== value;
      }
    });
    if (focus) {
      radio.focus();
    }
  }

  groups.forEach(function (group) {
    var radios = group.radios;
    radios.forEach(function (radio, index) {
      radio.addEventListener("click", function () {
        group.chosenByVisitor = true;
        select(group, radio, false);
      });
      radio.addEventListener("keydown", function (event) {
        var next = null;
        switch (event.key) {
          case "ArrowRight":
          case "ArrowDown":
            next = radios[(index + 1) % radios.length];
            break;
          case "ArrowLeft":
          case "ArrowUp":
            next = radios[(index - 1 + radios.length) % radios.length];
            break;
          case "Home":
            next = radios[0];
            break;
          case "End":
            next = radios[radios.length - 1];
            break;
          default:
            return;
        }
        event.preventDefault();
        group.chosenByVisitor = true;
        select(group, next, true);
      });
    });
  });

  page.classList.add("download-platform--js");
  groups.forEach(function (group) {
    group.element.hidden = false;
    select(group, group.element.querySelector('[aria-checked="true"]') || group.radios[0], false);
  });

  groups.forEach(function (group) {
    var detect = { "mac-cpu": detectMacCpu, "linux-cpu": detectLinuxCpu, os: detectOs }[group.element.getAttribute("data-detect")];
    if (detect) {
      detect(function (cpu) {
        var radio = group.element.querySelector('[data-detect="' + cpu + '"]');
        if (radio && !group.chosenByVisitor) {
          select(group, radio, false);
        }
      });
    }
  });

  // Chromium's client hints: calls back with the values, or with {} where there are none.
  function clientHints(names, callback) {
    var data = navigator.userAgentData;
    if (!data || !data.getHighEntropyValues) {
      callback({});
      return;
    }
    data.getHighEntropyValues(names).then(callback, function () {
      callback({});
    });
  }

  function platformName() {
    return (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  }

  // Calls back with "arm" or "x86" on a Mac where it can tell, else not at all.
  function detectMacCpu(callback) {
    if (!/^mac/i.test(platformName())) {
      return;
    }
    clientHints(["architecture"], function (values) {
      if (values.architecture === "arm" || values.architecture === "x86") {
        callback(values.architecture);
      } else {
        fromGpu();
      }
    });

    // Apple silicon's GPU is "Apple M1" and so on, Intel Macs' are Intel, AMD or NVIDIA. Safari
    // may say only "Apple GPU", which tells nothing.
    function fromGpu() {
      try {
        var gl = document.createElement("canvas").getContext("webgl");
        var info = gl && gl.getExtension("WEBGL_debug_renderer_info");
        var renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
        if (/Apple M\d/.test(renderer)) {
          callback("arm");
        } else if (/Intel|AMD|Radeon|NVIDIA|GeForce/i.test(renderer)) {
          callback("x86");
        }
      } catch (error) {
        // No WebGL: keep the default.
      }
    }
  }

  // Calls back with "arm" on 64-bit ARM Linux (not Android) where it can tell, else not at all.
  function detectLinuxCpu(callback) {
    var userAgent = navigator.userAgent || "";
    if (/Android/i.test(userAgent)) {
      return;
    }
    if (/Linux/i.test(userAgent) && /\b(aarch64|arm64)\b/i.test(userAgent)) {
      callback("arm");
      return;
    }
    if (!/^linux/i.test(platformName())) {
      return;
    }
    clientHints(["architecture", "bitness"], function (values) {
      if (values.architecture === "arm" && values.bitness === "64") {
        callback("arm");
      }
    });
  }

  // Calls back with "windows", "macos" or "linux" where it can tell, else not at all: the client
  // hints' platform, else navigator.platform, else the user agent (as assets/download-main.js).
  function detectOs(callback) {
    var userAgent = navigator.userAgent || "";
    if (/Android|iPhone|iPad|iPod|CrOS/i.test(userAgent)) {
      return;
    }
    var name = platformName() || userAgent;
    if (/android|chrome ?os|chromium ?os|iphone|ipad|ipod/i.test(name)) {
      return;
    }
    if (/^win|windows/i.test(name)) {
      callback("windows");
    } else if (/^mac|macintosh|mac os/i.test(name)) {
      // iPadOS's Safari says it is a Mac, but has a touch screen.
      if (!(navigator.maxTouchPoints > 1)) {
        callback("macos");
      }
    } else if (/linux|x11/i.test(name)) {
      callback("linux");
    }
  }

  // The command blocks' copy buttons: copy the block's text, and say "Copied" for a moment, also
  // to screen readers (in a live region, as the button's name stays "Copy commands").
  function setUpCopyButtons() {
    var buttons = document.querySelectorAll("[data-copy]");
    if (!buttons.length || !navigator.clipboard) {
      return;
    }
    var status = document.createElement("p");
    status.className = "visually-hidden";
    status.setAttribute("aria-live", "polite");
    document.body.appendChild(status);
    Array.prototype.forEach.call(buttons, function (button) {
      var label = button.querySelector("[data-copy-label]");
      var code = button.parentElement.querySelector("pre");
      var timer = null;
      button.hidden = false;
      button.addEventListener("click", function () {
        navigator.clipboard.writeText(code.textContent).then(function () {
          label.textContent = "Copied";
          status.textContent = "Copied";
          clearTimeout(timer);
          timer = setTimeout(function () {
            label.textContent = "Copy";
            status.textContent = "";
          }, 2000);
        });
      });
    });
  }
})();
