import React, { useEffect, useState } from 'react'
import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import { Dialog } from '@headlessui/react'
import ICAL from 'ical.js'
import { Button } from '@/components/Button'
import TitleOnlyEvent from './TitleOnlyEvent'

const localizer = momentLocalizer(moment)

const CalendarWidget = () => {
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [startRange, setStartRange] = useState(null) // Start range for events
  const [endRange, setEndRange] = useState(null) // End range for events
  const [loading, setLoading] = useState(true) // Loading state
  // This effect runs once when the component is mounted on the client
  useEffect(() => {
    // Set the date range after component mounts on the client
    setStartRange(moment().startOf('month').toDate())
    setEndRange(moment().add(13, 'years').endOf('month').toDate())
    setLoading(false) // Mark loading as false after initialization
  }, []) // Only run once after the component mounts

  // Fetch events only after startRange and endRange are initialized
  useEffect(() => {
    if (startRange && endRange) {
      const ICS_FEED_URL =
        'https://calendar.proton.me/api/calendar/v1/url/3ZAr2klON3qtvajb3K61Zspl_-vS7Cc93IC5Sz-31w5v7nvycMOFSE1di-ykoyCa8gooMstaFOwWDrZFPMdryQ==/calendar.ics?CacheKey=h6UfMcQ09yjHwydLV8LDPQ%3D%3D&PassphraseKey=uHD16Qip7qEYC4cr9csAaK3ImbG4Q8axRV_wMVX8PB4%3D'
      fetch(ICS_FEED_URL)
        .then((response) => response.text())
        .then((icsData) => {
          const jcalData = ICAL.parse(icsData)
          const comp = new ICAL.Component(jcalData)
          const vevents = comp.getAllSubcomponents('vevent')
          const parsedEvents = []

          vevents.forEach((vevent) => {
            const event = new ICAL.Event(vevent)
            if (event.isRecurring()) {
              const iterator = event.iterator()
              const duration = event.endDate
                ? event.endDate.toJSDate() - event.startDate.toJSDate()
                : 0
              let nextOccurrence
              while (
                (nextOccurrence = iterator.next()) &&
                nextOccurrence.toJSDate() <= endRange
              ) {
                const occurrenceStart = nextOccurrence.toJSDate()
                if (occurrenceStart >= startRange) {
                  parsedEvents.push({
                    title: event.summary || 'No Title',
                    start: occurrenceStart,
                    end: new Date(occurrenceStart.getTime() + duration),
                    description:
                      event.description || 'No description available',
                    location: event.location || 'No location provided',
                  })
                }
              }
            } else {
              parsedEvents.push({
                title: event.summary || 'No Title',
                start: event.startDate.toJSDate(),
                end: event.endDate ? event.endDate.toJSDate() : null,
                description: event.description || 'No description available',
                location: event.location || 'No location provided',
              })
            }
          })
          setEvents(parsedEvents)
        })
        .catch((error) => console.error('Error parsing ICS feed:', error))
    }
  }, [startRange, endRange]) // Run only after the date range is set

  // Show loading until everything is ready
  if (loading) {
    return <p>Loading...</p>
  }

  return (
    <div className="calendar not-prose wide">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 600 }}
        components={{ event: TitleOnlyEvent }}
        onSelectEvent={setSelectedEvent}
      />
      <EventDialog
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  )
}

function EventDialog({ event, onClose }) {
  if (!event) {
    return null
  }

  return (
    <Dialog
      open
      onClose={onClose}
      className="fade-in fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-veil p-4"
    >
      <Dialog.Panel className="w-full max-w-md border border-ink bg-paper p-6">
        <Dialog.Title className="text-h3">{event.title}</Dialog.Title>
        <dl className="mt-4 space-y-3 text-sm">
          <EventDetail label="Start">{formatDate(event.start)}</EventDetail>
          {event.end && (
            <EventDetail label="End">{formatDate(event.end)}</EventDetail>
          )}
          <EventDetail label="Location">
            {/^https?:\/\//i.test(event.location) ? (
              <a
                href={event.location}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                {event.location}
              </a>
            ) : (
              event.location
            )}
          </EventDetail>
          <EventDetail label="Description">{event.description}</EventDetail>
        </dl>
        <Button variant="secondary" onClick={onClose} className="mt-6">
          Close
        </Button>
      </Dialog.Panel>
    </Dialog>
  )
}

function EventDetail({ label, children }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="whitespace-pre-line [overflow-wrap:anywhere]">
        {children}
      </dd>
    </div>
  )
}

function formatDate(date) {
  return date.toLocaleString(undefined, {
    dateStyle: 'full',
    timeStyle: 'short',
  })
}

export default CalendarWidget
