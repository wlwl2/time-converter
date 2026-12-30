import React, { createContext, useContext, useEffect, useState } from "react"

import hourFormats from "../utils/hour-formats"

export const HourFormatContext = createContext(hourFormats["24"])
const storageKey = "clock-hour-format"

export function useClockFormat(showSeconds) {
  const format = useContext(HourFormatContext)
  return showSeconds ? format.timeWithSeconds : format.time
}

export function HourFormatProvider({ children, className }) {
  const [format, setFormat] = useState("24")

  useEffect(() => {
    try {
      if (window.localStorage.getItem(storageKey) === "12") setFormat("12")
    } catch {
      // The control still works for this visit if storage is unavailable.
    }
  }, [])

  function changeFormat(event) {
    const next = event.target.value
    setFormat(next)
    try {
      window.localStorage.setItem(storageKey, next)
    } catch {
      // Browser storage is optional.
    }
  }

  return (
    <HourFormatContext.Provider value={hourFormats[format]}>
      <label className={className}>
        Hour format:{" "}
        <select value={format} onChange={changeFormat}>
          <option value="24">24-hour</option>
          <option value="12">12-hour (AM/PM)</option>
        </select>
      </label>
      {children}
    </HourFormatContext.Provider>
  )
}
