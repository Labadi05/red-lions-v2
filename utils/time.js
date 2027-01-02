"use strict";

// dates are typed and shown in China time, wherever the server is
const timeZone = "Asia/Shanghai";

// "2027-01-09T15:00" from the form becomes a Date
exports.fromInput = value => (value ? new Date(`${value}:00+08:00`) : undefined);

// a Date becomes the text a datetime-local input expects
exports.toInput = date =>
  date ? date.toLocaleString("sv-SE", { timeZone }).slice(0, 16).replace(" ", "T") : "";

exports.showDate = date => date.toLocaleDateString("en-GB", { timeZone, weekday: "short", day: "numeric", month: "short" });
exports.showTime = date => date.toLocaleTimeString("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
