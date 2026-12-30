// Luxon formats the clocks; react-datepicker uses date-fns for its input.
module.exports = {
  "24": { time: "H:mm", timeWithSeconds: "H:mm:ss", dateInput: "d MMM yyyy H:mm" },
  "12": { time: "h:mm a", timeWithSeconds: "h:mm:ss a", dateInput: "d MMM yyyy h:mm a" },
}
