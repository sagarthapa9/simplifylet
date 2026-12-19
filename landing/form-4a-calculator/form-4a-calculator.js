/* ==========================================================================
   SimplifyLet — Form 4A (Section 13) rent increase calculator
   Pure calculation + small DOM controller. No network requests.
   ========================================================================== */

(function (root) {
  "use strict";

  var DAY_NAMES = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];
  var MONTH_NAMES = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  var FREQUENCIES = {
    monthly: { label: "Monthly", unit: "month" },
    weekly: { label: "Weekly", unit: "week" },
    fortnightly: { label: "Fortnightly", unit: "fortnight" },
    "4-weekly": { label: "4-Weekly", unit: "4 weeks" }
  };
  var METHODS = {
    hand: { label: "By hand" },
    post: { label: "First-class post" },
    email: { label: "Email (if agreed in the tenancy)" }
  };

  /* ------------------------------------------------------------------------
     Date helpers (all dates are UTC midnight to avoid DST shifts)
     ------------------------------------------------------------------------ */

  function utcDate(year, monthIndex, day) {
    return new Date(Date.UTC(year, monthIndex, day));
  }

  /** Parse a strict YYYY-MM-DD string. Returns null if invalid. */
  function parseDate(iso) {
    if (typeof iso !== "string") return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
    if (!m) return null;
    var year = Number(m[1]);
    var monthIndex = Number(m[2]) - 1;
    var day = Number(m[3]);
    var date = utcDate(year, monthIndex, day);
    if (
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== monthIndex ||
      date.getUTCDate() !== day
    ) {
      return null;
    }
    return date;
  }

  function toIsoDate(date) {
    var y = date.getUTCFullYear();
    var m = String(date.getUTCMonth() + 1).padStart(2, "0");
    var d = String(date.getUTCDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function addDays(date, days) {
    return new Date(date.getTime() + days * 86400000);
  }

  function diffDays(from, to) {
    return Math.round((to.getTime() - from.getTime()) / 86400000);
  }

  /** Add calendar months, clamping to the last day of a shorter month. */
  function addMonthsClamped(date, months) {
    var total = date.getUTCMonth() + months;
    var year = date.getUTCFullYear() + Math.floor(total / 12);
    var monthIndex = ((total % 12) + 12) % 12;
    var lastDay = utcDate(year, monthIndex + 1, 0).getUTCDate();
    var day = Math.min(date.getUTCDate(), lastDay);
    return utcDate(year, monthIndex, day);
  }

  function formatDateLong(date) {
    return (
      DAY_NAMES[date.getUTCDay()] +
      " " +
      date.getUTCDate() +
      " " +
      MONTH_NAMES[date.getUTCMonth()] +
      " " +
      date.getUTCFullYear()
    );
  }

  function formatDateShort(date) {
    return (
      date.getUTCDate() +
      " " +
      MONTH_NAMES[date.getUTCMonth()].slice(0, 3) +
      " " +
      date.getUTCFullYear()
    );
  }

  function isWorkingDay(date) {
    var dow = date.getUTCDay();
    return dow >= 1 && dow <= 5;
  }

  function addWorkingDays(date, count) {
    var result = date;
    var remaining = count;
    while (remaining > 0) {
      result = addDays(result, 1);
      if (isWorkingDay(result)) remaining -= 1;
    }
    return result;
  }

  /**
   * Deemed date of service.
   * Hand delivery / email: same working day (assumes before 4:30pm); if served
   * on a weekend, the next working day.
   * First-class post: 2 working days later.
   */
  function getDeemedServiceDate(serviceDate, method) {
    if (method === "post") return addWorkingDays(serviceDate, 2);
    return isWorkingDay(serviceDate)
      ? serviceDate
      : addWorkingDays(serviceDate, 1);
  }

  function daysInMonth(year, monthIndex) {
    return utcDate(year, monthIndex + 1, 0).getUTCDate();
  }

  function ordinal(n) {
    var mod100 = n % 100;
    if (mod100 >= 11 && mod100 <= 13) return n + "th";
    switch (n % 10) {
      case 1:
        return n + "st";
      case 2:
        return n + "nd";
      case 3:
        return n + "rd";
      default:
        return n + "th";
    }
  }

  /**
   * First day of a rent period on or after `date`.
   * Monthly: due day 1-31 (clamped to month end when shorter) or "last".
   * Weekly / fortnightly / 4-weekly: next matching weekday (0 = Sunday).
   */
  function getNextRentPeriodStart(date, frequency, dueDay) {
    if (frequency === "monthly") {
      var year = date.getUTCFullYear();
      var monthIndex = date.getUTCMonth();
      for (var offset = 0; offset < 14; offset += 1) {
        var y = year;
        var m = monthIndex + offset;
        y += Math.floor(m / 12);
        m = ((m % 12) + 12) % 12;
        var lastDay = daysInMonth(y, m);
        var day;
        if (dueDay === "last") {
          day = lastDay;
        } else {
          day = Math.min(Number(dueDay), lastDay);
        }
        var candidate = utcDate(y, m, day);
        if (candidate.getTime() >= date.getTime()) return candidate;
      }
      return null;
    }

    var target = Number(dueDay);
    var current = date.getUTCDay();
    var shift = (target - current + 7) % 7;
    return addDays(date, shift);
  }

  function dueDayLabel(frequency, dueDay) {
    if (frequency === "monthly") {
      return dueDay === "last" ? "Last day of month" : ordinal(Number(dueDay));
    }
    return DAY_NAMES[Number(dueDay)] || "";
  }

  /* ------------------------------------------------------------------------
     Money helpers
     ------------------------------------------------------------------------ */

  /** Parse a rent amount. Accepts £, commas and spaces. Returns NaN if invalid. */
  function parseAmount(raw) {
    if (raw === null || raw === undefined) return NaN;
    if (typeof raw === "number") {
      return isFinite(raw) && raw >= 0 ? raw : NaN;
    }
    var cleaned = String(raw).replace(/[£,\s]/g, "").trim();
    if (cleaned === "") return NaN;
    if (!/^\d+(\.\d+)?$/.test(cleaned)) return NaN;
    var value = Number(cleaned);
    return isFinite(value) ? value : NaN;
  }

  function formatMoney(amount) {
    var value = Math.round(Number(amount) * 100) / 100;
    var negative = value < 0;
    var abs = Math.abs(value);
    var whole = Math.floor(abs);
    var pence = Math.round((abs - whole) * 100);
    var digits = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    var text = pence === 0 ? "£" + digits : "£" + digits + "." + String(pence).padStart(2, "0");
    return negative ? "-" + text : text;
  }

  function formatPercent(value) {
    return (Math.round(value * 10) / 10).toFixed(1) + "%";
  }

  /* ------------------------------------------------------------------------
     Main calculation
     ------------------------------------------------------------------------ */

  /**
   * @param {Object} input
   * @param {string} input.tenancyStart YYYY-MM-DD
   * @param {string} [input.lastIncrease] YYYY-MM-DD or blank
   * @param {string} input.frequency monthly | weekly | fortnightly | 4-weekly
   * @param {string} input.dueDay monthly: "1".."31" or "last"; others: "0".."6"
   * @param {string} input.serviceDate YYYY-MM-DD
   * @param {string} input.method hand | post | email
   * @param {string|number} input.currentRent
   * @param {string|number} input.proposedRent
   */
  function calculateForm4a(input) {
    var data = input || {};
    var errors = {};

    var tenancyStart = parseDate(data.tenancyStart);
    if (!tenancyStart) {
      errors.tenancyStart = "Enter a valid tenancy start date.";
    }

    var lastIncrease = null;
    var lastIncreaseRaw = data.lastIncrease;
    if (
      lastIncreaseRaw !== undefined &&
      lastIncreaseRaw !== null &&
      String(lastIncreaseRaw).trim() !== ""
    ) {
      lastIncrease = parseDate(String(lastIncreaseRaw));
      if (!lastIncrease) {
        errors.lastIncrease = "Enter a valid date, or leave it blank if the rent has never increased.";
      }
    }

    var frequency = data.frequency;
    if (!frequency || !FREQUENCIES[frequency]) {
      errors.frequency = "Choose how often rent is paid.";
    }

    var dueDay = data.dueDay;
    if (frequency === "monthly") {
      var validMonthly =
        dueDay === "last" ||
        (/^\d+$/.test(String(dueDay)) &&
          Number(dueDay) >= 1 &&
          Number(dueDay) <= 31);
      if (!validMonthly) errors.dueDay = "Choose the day of the month rent is due.";
    } else if (frequency && FREQUENCIES[frequency]) {
      var validWeekday =
        /^\d+$/.test(String(dueDay)) &&
        Number(dueDay) >= 0 &&
        Number(dueDay) <= 6;
      if (!validWeekday) errors.dueDay = "Choose the day of the week rent is due.";
    }

    var serviceDate = parseDate(data.serviceDate);
    if (!serviceDate) {
      errors.serviceDate = "Enter the date you plan to serve Form 4A.";
    }

    var method = data.method;
    if (!method || !METHODS[method]) {
      errors.method = "Choose how you will serve Form 4A.";
    }

    if (tenancyStart && serviceDate && serviceDate.getTime() < tenancyStart.getTime()) {
      errors.serviceDate = "The date of service cannot be before the tenancy started.";
    }
    if (tenancyStart && lastIncrease && lastIncrease.getTime() < tenancyStart.getTime()) {
      errors.lastIncrease = "The last rent increase cannot be before the tenancy started.";
    }
    if (serviceDate && lastIncrease && lastIncrease.getTime() > serviceDate.getTime()) {
      errors.lastIncrease = "The last rent increase cannot be after the date of service.";
    }

    var currentRent = parseAmount(data.currentRent);
    if (isNaN(currentRent) || currentRent <= 0) {
      errors.currentRent = "Enter the current rent as a number greater than zero, for example 900.";
    }

    var proposedRent = parseAmount(data.proposedRent);
    if (isNaN(proposedRent) || proposedRent <= 0) {
      errors.proposedRent = "Enter the proposed new rent as a number greater than zero, for example 950.";
    } else if (!isNaN(currentRent) && currentRent > 0 && proposedRent <= currentRent) {
      errors.proposedRent = "The proposed new rent must be higher than the current rent.";
    }

    if (Object.keys(errors).length > 0) {
      return { ok: false, errors: errors };
    }

    var deemedService = getDeemedServiceDate(serviceDate, method);
    var noticeDate = addMonthsClamped(deemedService, 2);

    var anchor =
      lastIncrease && lastIncrease.getTime() > tenancyStart.getTime()
        ? lastIncrease
        : tenancyStart;
    var annualRuleDate = addDays(anchor, 364); // 52 weeks

    var governingRule;
    var bindingDate;
    if (noticeDate.getTime() > annualRuleDate.getTime()) {
      governingRule = "notice";
      bindingDate = noticeDate;
    } else if (annualRuleDate.getTime() > noticeDate.getTime()) {
      governingRule = "annual";
      bindingDate = annualRuleDate;
    } else {
      governingRule = "both";
      bindingDate = noticeDate;
    }

    var earliestStart = getNextRentPeriodStart(bindingDate, frequency, dueDay);
    var alignmentDays = diffDays(bindingDate, earliestStart);

    var diff = Math.round((proposedRent - currentRent) * 100) / 100;
    var percent = (diff / currentRent) * 100;

    return {
      ok: true,
      tenancyStart: tenancyStart,
      lastIncrease: lastIncrease,
      frequency: frequency,
      frequencyLabel: FREQUENCIES[frequency].label,
      frequencyUnit: FREQUENCIES[frequency].unit,
      dueDay: dueDay,
      dueDayLabel: dueDayLabel(frequency, dueDay),
      serviceDate: serviceDate,
      method: method,
      methodLabel: METHODS[method].label,
      deemedService: deemedService,
      noticeDate: noticeDate,
      anchor: anchor,
      annualRuleDate: annualRuleDate,
      bindingDate: bindingDate,
      governingRule: governingRule,
      earliestStart: earliestStart,
      alignmentDays: alignmentDays,
      rent: {
        current: currentRent,
        proposed: proposedRent,
        diff: diff,
        percent: percent,
        annualEquivalentCurrent: annualEquivalent(currentRent, frequency),
        annualEquivalentProposed: annualEquivalent(proposedRent, frequency)
      }
    };
  }

  function annualEquivalent(rent, frequency) {
    var multiplier =
      frequency === "monthly"
        ? 12
        : frequency === "weekly"
          ? 52
          : frequency === "fortnightly"
            ? 26
            : 13;
    return Math.round(rent * multiplier * 100) / 100;
  }

  function buildSummaryText(result) {
    var lines = [];
    lines.push("Form 4A rent increase summary (SimplifyLet)");
    lines.push("Tenancy start: " + formatDateLong(result.tenancyStart));
    lines.push(
      "Last rent increase: " +
        (result.lastIncrease ? formatDateLong(result.lastIncrease) : "None / not increased before")
    );
    lines.push(
      "Planned service: " +
        formatDateLong(result.serviceDate) +
        " (" +
        result.methodLabel +
        ")"
    );
    lines.push("Deemed date of service: " + formatDateLong(result.deemedService));
    lines.push(
      "Minimum 2 calendar months' notice from deemed service: " +
        formatDateLong(result.noticeDate)
    );
    lines.push(
      "52-week rule (52 weeks from " +
        formatDateLong(result.anchor) +
        "): " +
        formatDateLong(result.annualRuleDate)
    );
    lines.push(
      "Next matching rent period start: " +
        formatDateLong(result.earliestStart) +
        " (" +
        result.dueDayLabel +
        ")"
    );
    lines.push(
      "Earliest valid new rent start date: " + formatDateLong(result.earliestStart)
    );
    lines.push(
      "Rent: " +
        formatMoney(result.rent.current) +
        " -> " +
        formatMoney(result.rent.proposed) +
        " per " +
        result.frequencyUnit +
        " (+" +
        formatMoney(result.rent.diff) +
        ", +" +
        formatPercent(result.rent.percent) +
        ")"
    );
    lines.push("General information only, not legal advice. Check GOV.UK before serving Form 4A.");
    return lines.join("\n");
  }

  /* ------------------------------------------------------------------------
     Browser wiring
     ------------------------------------------------------------------------ */

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
      var form = document.getElementById("form4a-form");
      if (!form) return;

      var frequencySelect = document.getElementById("f4a-frequency");
      var dueDaySelect = document.getElementById("f4a-due-day");
      var serviceDateInput = document.getElementById("f4a-service-date");

      var resultPanel = document.getElementById("f4a-result");
      var placeholder = document.getElementById("f4a-result-placeholder");
      var content = document.getElementById("f4a-result-content");
      var startEl = document.getElementById("f4a-earliest-start");
      var breakdownEl = document.getElementById("f4a-breakdown");
      var rentSummaryEl = document.getElementById("f4a-rent-summary");
      var actionsEl = document.getElementById("f4a-actions");
      var copyButton = document.getElementById("f4a-copy");
      var printButton = document.getElementById("f4a-print");
      var copyStatus = document.getElementById("f4a-copy-status");
      var reminderCta = document.getElementById("f4a-reminder");

      var lastResult = null;

      function todayIso() {
        var now = new Date();
        return (
          now.getFullYear() +
          "-" +
          String(now.getMonth() + 1).padStart(2, "0") +
          "-" +
          String(now.getDate()).padStart(2, "0")
        );
      }

      if (serviceDateInput && !serviceDateInput.value) {
        serviceDateInput.value = todayIso();
      }

      function fillDueDays() {
        var frequency = frequencySelect.value;
        var previous = dueDaySelect.value;
        var options = [];

        if (frequency === "monthly") {
          for (var d = 1; d <= 31; d += 1) {
            options.push({ value: String(d), label: ordinal(d) });
          }
          options.push({ value: "last", label: "Last day of month" });
        } else {
          // Monday first, Sunday last, for a UK-friendly order.
          var order = [1, 2, 3, 4, 5, 6, 0];
          for (var i = 0; i < order.length; i += 1) {
            options.push({ value: String(order[i]), label: DAY_NAMES[order[i]] });
          }
        }

        dueDaySelect.innerHTML = "";
        options.forEach(function (option) {
          var el = document.createElement("option");
          el.value = option.value;
          el.textContent = option.label;
          dueDaySelect.appendChild(el);
        });

        var hasPrevious = options.some(function (option) {
          return option.value === previous;
        });
        if (hasPrevious) {
          dueDaySelect.value = previous;
        } else if (frequency === "monthly") {
          dueDaySelect.value = "1";
        } else {
          dueDaySelect.value = "1";
        }
      }

      fillDueDays();
      frequencySelect.addEventListener("change", fillDueDays);

      function fieldByName(name) {
        return form.elements[name];
      }

      function setError(name, message) {
        var field = fieldByName(name);
        var errorEl = document.getElementById("f4a-" + name + "-error");
        if (!field) return;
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

      var fieldOrder = [
        "tenancyStart",
        "lastIncrease",
        "frequency",
        "dueDay",
        "serviceDate",
        "method",
        "currentRent",
        "proposedRent"
      ];

      function clearErrors() {
        fieldOrder.forEach(function (name) {
          setError(name, "");
        });
      }

      form.addEventListener("input", function (event) {
        var target = event.target;
        if (target && target.name && target.hasAttribute("aria-invalid")) {
          setError(target.name, "");
        }
      });

      function escapeHtml(text) {
        return String(text)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      function renderBreakdown(result) {
        var rows = [];
        rows.push({
          label: "Planned date of serving Form 4A",
          value: formatDateLong(result.serviceDate),
          note: result.methodLabel
        });

        var serviceNote =
          result.method === "post"
            ? "First-class post: add 2 working days."
            : "Hand delivery or email before 4:30pm: served the same working day (weekends roll to the next working day).";
        rows.push({
          label: "Deemed date of service",
          value: formatDateLong(result.deemedService),
          note: serviceNote
        });

        rows.push({
          label: "Rule 1 — minimum notice",
          value: formatDateLong(result.noticeDate),
          note: "2 full calendar months after deemed service."
        });

        rows.push({
          label: "Rule 2 — 52-week rule",
          value: formatDateLong(result.annualRuleDate),
          note:
            "52 weeks (364 days) after " +
            formatDateLong(result.anchor) +
            (result.lastIncrease ? " (the later of tenancy start and last increase)." : " (tenancy start; no previous increase entered).")
        });

        var governingText =
          result.governingRule === "notice"
            ? "The 2-month notice date is later, so it controls."
            : result.governingRule === "annual"
              ? "The 52-week rule date is later, so it controls."
              : "Both rules give the same date.";
        rows.push({
          label: "Earliest possible start before rent day alignment",
          value: formatDateLong(result.bindingDate),
          note: governingText
        });

        var alignmentNote =
          result.alignmentDays === 0
            ? "This date already falls on a rent period start day (" +
              result.dueDayLabel +
              ")."
            : "Moved forward " +
              result.alignmentDays +
              " day" +
              (result.alignmentDays === 1 ? "" : "s") +
              " to the next rent period start day (" +
              result.dueDayLabel +
              ").";
        rows.push({
          label: "Rule 3 — rent period alignment",
          value: formatDateLong(result.earliestStart),
          note: alignmentNote
        });

        breakdownEl.innerHTML = rows
          .map(function (row) {
            return (
              '<li class="f4a-breakdown__item">' +
              '<span class="f4a-breakdown__label">' +
              escapeHtml(row.label) +
              "</span>" +
              '<span class="f4a-breakdown__value">' +
              escapeHtml(row.value) +
              "</span>" +
              '<span class="f4a-breakdown__note">' +
              escapeHtml(row.note) +
              "</span>" +
              "</li>"
            );
          })
          .join("");
      }

      function renderRentSummary(result) {
        var rent = result.rent;
        var unit = result.frequencyUnit;
        rentSummaryEl.innerHTML =
          '<div class="f4a-metric"><span class="f4a-metric__label">Current rent</span><span class="f4a-metric__value">' +
          escapeHtml(formatMoney(rent.current)) +
          " <small>per " +
          escapeHtml(unit) +
          "</small></span></div>" +
          '<div class="f4a-metric"><span class="f4a-metric__label">Proposed new rent</span><span class="f4a-metric__value">' +
          escapeHtml(formatMoney(rent.proposed)) +
          " <small>per " +
          escapeHtml(unit) +
          "</small></span></div>" +
          '<div class="f4a-metric"><span class="f4a-metric__label">Increase</span><span class="f4a-metric__value">+' +
          escapeHtml(formatMoney(rent.diff)) +
          " <small>+" +
          escapeHtml(formatPercent(rent.percent)) +
          "</small></span></div>";
      }

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        clearErrors();

        var result = calculateForm4a({
          tenancyStart: form.elements.tenancyStart.value,
          lastIncrease: form.elements.lastIncrease.value,
          frequency: frequencySelect.value,
          dueDay: dueDaySelect.value,
          serviceDate: serviceDateInput.value,
          method: form.elements.method.value,
          currentRent: form.elements.currentRent.value,
          proposedRent: form.elements.proposedRent.value
        });

        if (!result.ok) {
          var firstInvalid = null;
          fieldOrder.forEach(function (name) {
            if (result.errors[name]) {
              setError(name, result.errors[name]);
              if (!firstInvalid) firstInvalid = fieldByName(name);
            }
          });
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        lastResult = result;
        startEl.textContent = formatDateLong(result.earliestStart);
        renderBreakdown(result);
        renderRentSummary(result);
        placeholder.hidden = true;
        content.hidden = false;
        actionsEl.hidden = false;
        reminderCta.hidden = false;
        copyStatus.textContent = "";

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
            event: "form4a_calculated",
            form4a_frequency: result.frequency
          });
        }
      });

      function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          return navigator.clipboard.writeText(text);
        }
        return new Promise(function (resolve, reject) {
          try {
            var textarea = document.createElement("textarea");
            textarea.value = text;
            textarea.setAttribute("readonly", "");
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            var ok = document.execCommand("copy");
            document.body.removeChild(textarea);
            if (ok) resolve();
            else reject(new Error("copy failed"));
          } catch (error) {
            reject(error);
          }
        });
      }

      if (copyButton) {
        copyButton.addEventListener("click", function () {
          if (!lastResult) return;
          copyText(buildSummaryText(lastResult))
            .then(function () {
              copyStatus.textContent = "Summary copied to your clipboard.";
            })
            .catch(function () {
              copyStatus.textContent =
                "Could not copy automatically. Select the text above and copy it manually.";
            });
        });
      }

      if (printButton) {
        printButton.addEventListener("click", function () {
          window.print();
        });
      }
    });
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      FREQUENCIES: FREQUENCIES,
      METHODS: METHODS,
      parseDate: parseDate,
      toIsoDate: toIsoDate,
      addDays: addDays,
      diffDays: diffDays,
      addMonthsClamped: addMonthsClamped,
      formatDateLong: formatDateLong,
      formatDateShort: formatDateShort,
      isWorkingDay: isWorkingDay,
      addWorkingDays: addWorkingDays,
      getDeemedServiceDate: getDeemedServiceDate,
      getNextRentPeriodStart: getNextRentPeriodStart,
      dueDayLabel: dueDayLabel,
      parseAmount: parseAmount,
      formatMoney: formatMoney,
      formatPercent: formatPercent,
      calculateForm4a: calculateForm4a,
      buildSummaryText: buildSummaryText
    };
  }

  if (root) {
    root.SimplifyLetForm4a = {
      calculateForm4a: calculateForm4a,
      buildSummaryText: buildSummaryText
    };
  }
})(typeof window !== "undefined" ? window : null);
