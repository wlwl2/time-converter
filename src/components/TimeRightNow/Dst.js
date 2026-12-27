import React, {Component} from "react"
import css from "./Dst.module.css"
import {DateTime, Interval} from "luxon"

// Build the options once so the clock's half-second ticks can reuse them.
const yearOptions = []
for (let year = 1900; year <= 2100; year++) {
  yearOptions.push(<option key={year} value={year}>{year}</option>)
}

function FebruaryDays ({currentYear}) {
  const [selectedYear, setSelectedYear] = React.useState(null)
  const year = selectedYear || currentYear
  const days = DateTime.utc(year, 2).daysInMonth

  return (
    <div>
      February{" "}
      <select
        className={css.yearSelect}
        aria-label="Year for February"
        value={year}
        onChange={event => setSelectedYear(Number(event.target.value))}
      >
        {yearOptions}
      </select>{" "}
      <span role="status">has {days} days.</span>
    </div>
  )
}

class Dst extends Component {
  constructor (props) {
    super(props)
    this.dateNowFormat = "ccc d LLL y"
    this.dstChangeDetection = this.dstChangeDetection.bind(this)
  }
  
  dstChangeDetection (dstYear, dstChangeTimeZone) {
    const startOfYearDate = DateTime.fromObject({ 
      year: dstYear, month: 1, day: 1,
      hour: 0, minute: 0, second: 0, zone: dstChangeTimeZone })
    
    const endOfYearDate = DateTime.fromObject({ 
      year: dstYear, month: 12, day: 31,
      hour: 23, minute: 59, second: 59, zone: dstChangeTimeZone })
    
    const daysInYear = Interval.fromDateTimes(
      startOfYearDate.startOf("day"), 
      endOfYearDate.endOf("day"))
    .splitBy({days: 1}).map(d => d.start)
    
    const dstStatuses = []
    
    const dstChangeDates = []
    
    daysInYear.forEach(function (day) {
      if (day.isInDST === true) {
        dstStatuses.push("In DST")
      } 
      if (day.isInDST === false) {
        dstStatuses.push("Not In DST")
      }
    })
    
    for (var i = 0; i < dstStatuses.length; i++) {
      if (dstStatuses[i + 1]) {
        if (
          (dstStatuses[i] === "In DST" && dstStatuses[i + 1] === "Not In DST") ||
          (dstStatuses[i] === "Not In DST" && dstStatuses[i + 1] === "In DST")
        ) {
          dstChangeDates.push(daysInYear[i].toFormat(this.dateNowFormat))
        }
      }
    }
    
    const dstChangeDatesJoined = dstChangeDates.join(' and ')
    
    let finalMessage
    
    if (dstChangeDates.length === 0) {
      finalMessage = ``
    } 
    
    if (dstChangeDates.length > 0) {
      finalMessage = `DST changes on (approx.): ${dstChangeDatesJoined} in ${dstChangeTimeZone}.`
    }
    
    return finalMessage
  }
  
  render () {
    return (
      <section className={css.mainTimeGroup}>
        <div>
          <FebruaryDays
            currentYear={this.props.timeNow.setZone(this.props.timeZone).year}
          />
          <div>
            {this.dstChangeDetection(this.props.timeNow.year, this.props.timeZone)}
          </div>
        </div>
      </section>
    )
  }
}

export default Dst