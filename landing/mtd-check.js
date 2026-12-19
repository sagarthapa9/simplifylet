/* ==========================================================================
   SimplifyLet — Making Tax Digital (MTD) check
   Pure calculation + small DOM controller. No network requests.
   ========================================================================== */

(function (root) {
  "use strict";

  var THRESHOLDS = {
    y2425: 50000,
    y2526: 30000,
    y2627: 20000
  };

  /**
   * Parse a money amount typed by the user.
   * Accepts blanks (as 0), numbers and strings with £, commas or spaces.
   * Returns NaN for anything negative, non-numeric or not finite.
   */
  function parseAmount(raw) {
    if (raw === null || raw === undefined) return 0;
    if (typeof raw === "number") {
      return isFinite(raw) && raw >= 0 ? raw : NaN;
    }
    var cleaned = String(raw).replace(/[£,\s]/g, "").trim();
    if (cleaned === "") return 0;
    if (!/^\d+(\.\d+)?$/.test(cleaned)) return NaN;
    var value = Number(cleaned);
    return isFinite(value) ? value : NaN;
  }

  /** Format a whole-pound amount for display, e.g. £25,000. */
  function formatMoney(amount) {
    var rounded = Math.round(Number(amount) || 0);
    var negative = rounded < 0;
    var digits = String(Math.abs(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (negative ? "-" : "") + "\u00A3" + digits;
  }

  /**
   * Work out the Making Tax Digital for Income Tax start date from the
   * landlord's answers. Income is gross (turnover) property plus
   * self-employment income for each tax year.
   *
   * @param {Object} input
   * @param {boolean} input.registered  Registered for Self Assessment
   * @param {number|string} input.property2425
   * @param {number|string} input.self2425
   * @param {number|string} input.property2526
   * @param {number|string} input.self2526
   * @param {number|string} input.property2627
   * @param {number|string} input.self2627
   */
  function calculateMtd(input) {
    var data = input || {};
    var p24 = parseAmount(data.property2425);
    var s24 = parseAmount(data.self2425);
    var p25 = parseAmount(data.property2526);
    var s25 = parseAmount(data.self2526);
    var p26 = parseAmount(data.property2627);
    var s26 = parseAmount(data.self2627);

    if ([p24, s24, p25, s25, p26, s26].some(isNaN)) {
      throw new Error("Income amounts must be non-negative numbers.");
    }

    var q24 = p24 + s24;
    var q25 = p25 + s25;
    var q26 = p26 + s26;
    var highest = Math.max(q24, q25, q26);

    if (!data.registered) {
      return {
        when: "Not yet",
        title: "Making Tax Digital follows Self Assessment",
        detail:
          "Making Tax Digital for Income Tax applies to landlords and sole traders who are registered for Self Assessment. If your rental income means you need to register for Self Assessment, check HMRC's guidance first, then come back and check your date once you are registered.",
        firstUpdate: null,
        year: "",
        qualifyingIncome: highest
      };
    }

    if (q24 > THRESHOLDS.y2425) {
      return {
        when: "6 April 2026",
        title: "You should already be using Making Tax Digital",
        detail:
          "Your gross income for 2024 to 2025 was " +
          formatMoney(q24) +
          ", over the " +
          formatMoney(THRESHOLDS.y2425) +
          " limit. HMRC expects you to have been using Making Tax Digital for Income Tax since 6 April 2026.",
        firstUpdate: "7 August 2026 (for 6 April to 5 July 2026)",
        year: "2024 to 2025",
        qualifyingIncome: q24
      };
    }

    if (q25 > THRESHOLDS.y2526) {
      return {
        when: "6 April 2027",
        title: "You will need Making Tax Digital from 6 April 2027",
        detail:
          "Your gross income for 2025 to 2026 was " +
          formatMoney(q25) +
          ", over the " +
          formatMoney(THRESHOLDS.y2526) +
          " limit. You need to use Making Tax Digital for Income Tax from 6 April 2027.",
        firstUpdate: "7 August 2027 (for 6 April to 5 July 2027)",
        year: "2025 to 2026",
        qualifyingIncome: q25
      };
    }

    if (q26 > THRESHOLDS.y2627) {
      return {
        when: "6 April 2028",
        title: "You are likely to need Making Tax Digital from 6 April 2028",
        detail:
          "On your estimate, gross income for 2026 to 2027 will be " +
          formatMoney(q26) +
          ", over the " +
          formatMoney(THRESHOLDS.y2627) +
          " limit. You are likely to need Making Tax Digital for Income Tax from 6 April 2028.",
        firstUpdate: "7 August 2028 (for 6 April to 5 July 2028)",
        year: "2026 to 2027",
        qualifyingIncome: q26
      };
    }

    return {
      when: "Not on current thresholds",
      title: "Your income is under every announced threshold",
      detail:
        "On the figures you gave, your gross income is not over " +
        formatMoney(THRESHOLDS.y2425) +
        " in 2024 to 2025, " +
        formatMoney(THRESHOLDS.y2526) +
        " in 2025 to 2026 or " +
        formatMoney(THRESHOLDS.y2627) +
        " in 2026 to 2027. Check again each year in case the rules or your income change.",
      firstUpdate: null,
      year: "",
      qualifyingIncome: highest
    };
  }

  /* ------------------------------------------------------------------------
     Browser wiring
     ------------------------------------------------------------------------ */

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
      var form = document.getElementById("mtd-form");
      if (!form) return;

      var moneyFields = [
        "property-2425",
        "self-2425",
        "property-2526",
        "self-2526",
        "property-2627",
        "self-2627"
      ];
      var senderLoaded = false;
      var SENDER_ACCOUNT_ID = "91e12560312809";

      // Load the Sender.net embed only once the email block is actually shown,
      // so the hidden iframe is not left with a zero height.
      function loadSenderForm() {
        if (senderLoaded) return;
        senderLoaded = true;

        var s = window;
        var er = "sender";
        s["Sender"] = er;
        s[er] = s[er] || function () {
          (s[er].q = s[er].q || []).push(arguments);
        };
        s[er].l = 1 * new Date();
        s[er].on = function (event, callback) {
          s[er].listeners = s[er].listeners || {};
          (s[er].listeners[event] = s[er].listeners[event] || []).push(callback);
        };

        var script = document.createElement("script");
        script.async = true;
        script.src = "https://cdn.sender.net/accounts_resources/universal.js";
        document.head.appendChild(script);
        s[er](SENDER_ACCOUNT_ID);
      }

      var resultPanel = document.getElementById("mtd-result");
      var placeholder = document.getElementById("mtd-result-placeholder");
      var content = document.getElementById("mtd-result-content");
      var whenEl = document.getElementById("mtd-result-when");
      var titleEl = document.getElementById("mtd-result-title");
      var detailEl = document.getElementById("mtd-result-detail");
      var firstUpdateRow = document.getElementById("mtd-result-first-update-row");
      var firstUpdateEl = document.getElementById("mtd-result-first-update");
      var emailBlock = document.getElementById("mtd-email");

      function setFieldError(field, message) {
        var errorEl = document.getElementById(field.id + "-error");
        if (message) {
          field.setAttribute("aria-invalid", "true");
          if (errorEl) {
            errorEl.textContent = message;
            errorEl.hidden = false;
          }
        } else {
          field.removeAttribute("aria-invalid");
          if (errorEl) {
            errorEl.textContent = "";
            errorEl.hidden = true;
          }
        }
      }

      function clearErrors() {
        var registered = form.querySelector("#registered");
        setFieldError(registered, "");
        moneyFields.forEach(function (id) {
          var field = document.getElementById(id);
          if (field) setFieldError(field, "");
        });
      }

      form.addEventListener("input", function (event) {
        var target = event.target;
        if (target && target.id && target.hasAttribute("aria-invalid")) {
          setFieldError(target, "");
        }
      });

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        clearErrors();

        var registeredSelect = form.querySelector("#registered");
        var registeredValue = registeredSelect.value;
        var firstInvalid = null;

        if (registeredValue !== "yes" && registeredValue !== "no") {
          setFieldError(registeredSelect, "Choose Yes or No.");
          firstInvalid = registeredSelect;
        }

        var values = {};
        moneyFields.forEach(function (id) {
          var field = document.getElementById(id);
          var parsed = parseAmount(field.value);
          if (isNaN(parsed)) {
            setFieldError(
              field,
              "Enter a number, for example 25000. Leave blank if you had none."
            );
            if (!firstInvalid) firstInvalid = field;
          } else {
            values[id] = parsed;
          }
        });

        if (firstInvalid) {
          firstInvalid.focus();
          return;
        }

        var result = calculateMtd({
          registered: registeredValue === "yes",
          property2425: values["property-2425"],
          self2425: values["self-2425"],
          property2526: values["property-2526"],
          self2526: values["self-2526"],
          property2627: values["property-2627"],
          self2627: values["self-2627"]
        });

        whenEl.textContent = result.when;
        titleEl.textContent = result.title;
        detailEl.textContent = result.detail;

        if (result.firstUpdate) {
          firstUpdateEl.textContent = result.firstUpdate;
          firstUpdateRow.hidden = false;
        } else {
          firstUpdateEl.textContent = "";
          firstUpdateRow.hidden = true;
        }

        placeholder.hidden = true;
        content.hidden = false;
        emailBlock.hidden = false;
        loadSenderForm();

        resultPanel.setAttribute("data-result", "ready");
        resultPanel.focus({ preventScroll: true });
        if (typeof resultPanel.scrollIntoView === "function") {
          var reduceMotion =
            typeof window.matchMedia === "function" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          resultPanel.scrollIntoView({
            block: "nearest",
            behavior: reduceMotion ? "auto" : "smooth"
          });
        }

        if (window.dataLayer) {
          window.dataLayer.push({
            event: "mtd_check_completed",
            mtd_start: result.when
          });
        }
      });
    });
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      THRESHOLDS: THRESHOLDS,
      parseAmount: parseAmount,
      formatMoney: formatMoney,
      calculateMtd: calculateMtd
    };
  }

  if (root) {
    root.SimplifyLetMtd = {
      calculateMtd: calculateMtd,
      parseAmount: parseAmount,
      formatMoney: formatMoney
    };
  }
})(typeof window !== "undefined" ? window : null);
