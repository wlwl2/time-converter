const assert = require("assert")
const { DateTime } = require("luxon")
const { format } = require("date-fns")
const formats = require("../src/utils/hour-formats")

// Check both formatting engines used by the site, including AM/PM boundaries.
for (const [hour, ampm, military] of [
  [0, "12:03 AM", "0:03"],
  [12, "12:03 PM", "12:03"],
  [23, "11:03 PM", "23:03"],
]) {
  for (const [style, expected] of [["12", ampm], ["24", military]]) {
    const clock = DateTime.utc(2024, 5, 1, hour, 3, 4)
    const tokens = formats[style]
    assert.strictEqual(clock.toFormat(tokens.time), expected)
    assert.strictEqual(clock.toFormat(tokens.timeWithSeconds), expected.replace(":03", ":03:04"))
    assert.strictEqual(format(new Date(2024, 4, 1, hour, 3), tokens.dateInput), "1 May 2024 " + expected)
  }
}
console.log("Hour-format checks passed.")
