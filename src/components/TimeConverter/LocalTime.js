import React from "react"
import { useClockFormat } from "../hourFormat"
import css from "./LocalTime.module.css"

function LocalTime (props) {
  const timeNowFormat = useClockFormat(true)
  const dateNowFormat = "ccc d LLL y"
  const namedOffsetFormat = "ZZZZZ"
  
  return (
    <section className={css.mainTimeGroup}>
      Local Time:
      <div className={css.timeNow}>
        {props.timeNow.setZone(props.timeZone).toFormat(timeNowFormat)}
      </div>
      <div className={css.dateNow}>
        {props.timeNow.setZone(props.timeZone).toFormat(dateNowFormat)}
      </div>
      <div className={css.namedOffsetNow}>
        {props.timeNow.setZone(props.timeZone).toFormat(namedOffsetFormat)}
      </div>
    </section>
  )
}

export default LocalTime
