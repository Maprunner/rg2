import { Worldfile } from "./worldfile"

// Need to avoid unfortunate name clash with DOM Event class
export class RG2Event {
  constructor(data) {
    this.kartatid = data.id
    this.mapid = data.mapid
    this.format = data.format
    this.name = data.name
    this.date = data.date
    // need to be able to convert times to UTC when processing GPX files
    // arbitrary value of 08:00:00 allows for fact UK (at least) changtes after midnight but before 08:00:00
    const eventDate = new Date(data.date + "T08:00:00")
    // getTimezoneOffset returns minutes, convert to seconds
    this.timeZoneOffset = eventDate.getTimezoneOffset() * 60
    this.club = data.club
    this.rawtype = data.type
    switch (data.type) {
      case "I":
        this.type = "International event"
        break
      case "N":
        this.type = "National event"
        break
      case "R":
        this.type = "Regional event"
        break
      case "L":
        this.type = "Local event"
        break
      case "T":
        this.type = "Training event"
        break
      default:
        this.type = "Unknown"
        break
    }
    this.comment = data.comment
    this.locked = data.locked
    this.courses = 0
    if (data.suffix === undefined) {
      this.mapfilename = this.mapid + "." + "jpg"
    } else {
      this.mapfilename = this.mapid + "." + data.suffix
    }
    this.worldfile = new Worldfile(data)
  }
}
