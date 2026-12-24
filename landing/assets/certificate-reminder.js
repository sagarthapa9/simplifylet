/* SimplifyLet free certificate calendar reminder widget (.ics).
   Zero-dependency, browser-only: calculates the expiry date (1 year for CP12,
   5 years for EICR), sets a reminder 2 months early and downloads an .ics file. */
(function () {
  "use strict";

  var btn = document.getElementById("download-ics-btn");
  var feedback = document.getElementById("reminder-feedback");
  if (!btn || !feedback) return;

  function pad(n) { return String(n).padStart(2, "0"); }

  function fmtICSDate(d) {
    return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
  }

  function fmtStamp(d) {
    return (
      d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
      "T" + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + "Z"
    );
  }

  function parseIsoDate(value) {
    var parts = value.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  // Add months without overflowing into the next month (e.g. 30 Apr - 2 months = 28/29 Feb).
  function addMonths(date, months) {
    var target = new Date(date.getFullYear(), date.getMonth() + months, 1);
    var lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    target.setDate(Math.min(date.getDate(), lastDay));
    return target;
  }

  function longDate(d) {
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  }

  function icsText(value) {
    return String(value)
      .replace(/\r?\n/g, " ")
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,");
  }

  btn.addEventListener("click", function () {
    var type = document.getElementById("cert-type").value;
    var rawDate = document.getElementById("cert-date").value;
    var prop = (document.getElementById("prop-label").value || "Rental Property").trim();
    if (!prop) prop = "Rental Property";

    if (!rawDate) {
      feedback.textContent = "Please select your last inspection date first.";
      return;
    }

    var years = type === "CP12" ? 1 : 5;
    var label = type === "CP12" ? "Gas Safety Certificate (CP12)" : "EICR Electrical Safety Check";
    var guideUrl =
      type === "CP12"
        ? "https://simplifylet.co.uk/guides/gas-safety-certificate-landlord-database/"
        : "https://simplifylet.co.uk/guides/eicr-electrical-safety-rules-landlords-england/";

    var last = parseIsoDate(rawDate);
    var expiry = addMonths(last, years * 12);
    var remind = addMonths(expiry, -2);
    var nextDay = new Date(remind.getFullYear(), remind.getMonth(), remind.getDate() + 1);

    var expiryStr = longDate(expiry);
    var remindStr = longDate(remind);
    var safeProp = icsText(prop);
    var summary = "Book " + icsText(label) + " - " + safeProp;
    var description =
      icsText(
        "Your " + label + " for " + prop + " expires on " + expiryStr +
        ". Book an engineer now to keep your anniversary date and update your Landlord Database record."
      ) +
      " Guide: " + guideUrl;

    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//SimplifyLet//Landlord Reminder//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "@simplifylet.co.uk",
      "DTSTAMP:" + fmtStamp(new Date()),
      "DTSTART;VALUE=DATE:" + fmtICSDate(remind),
      "DTEND;VALUE=DATE:" + fmtICSDate(nextDay),
      "SUMMARY:" + summary,
      "DESCRIPTION:" + description,
      "URL:" + guideUrl,
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      "DESCRIPTION:" + summary,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR"
    ];

    var blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = type.toLowerCase() + "-renewal-reminder.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);

    feedback.textContent =
      "Downloaded! Expiry date: " + expiryStr +
      " (reminder set 2 months earlier, on " + remindStr + ").";
  });
})();
