import { mockEvents } from '../data/mockEvents'
import type { EventProvider, EventProviderInput, ExternalEvent } from '../types'

const normalize = (value: string): string => value.trim().toLowerCase()

const filterByInput = (events: ExternalEvent[], input: EventProviderInput): ExternalEvent[] => {
  const normalizedCity = normalize(input.city)

  if (!normalizedCity) {
    return events
  }

  return events.filter((event) => normalize(event.city).includes(normalizedCity))
}

export class MockEventProvider implements EventProvider {
  async getEvents(input: EventProviderInput): Promise<ExternalEvent[]> {
    return filterByInput(mockEvents, input)
  }
}

export class BookMyShowEventProvider implements EventProvider {
  async getEvents(input: EventProviderInput): Promise<ExternalEvent[]> {
    // Compliance notice:
    // - Do not scrape BookMyShow or District.
    // - Do not reverse-engineer private APIs.
    // - Do not bypass platform restrictions.
    // - Real integrations must use approved APIs, licensed feeds,
    //   partner integrations, or backend/serverless integrations.
    // - Keep API keys and tokens out of frontend code.
    const bookMyShowStyleEvents = mockEvents.filter((event) => event.source === 'bookmyshow')
    return filterByInput(bookMyShowStyleEvents, input)
  }
}

export class DistrictEventProvider implements EventProvider {
  async getEvents(input: EventProviderInput): Promise<ExternalEvent[]> {
    // Compliance notice:
    // - Do not scrape BookMyShow or District.
    // - Do not reverse-engineer private APIs.
    // - Do not bypass platform restrictions.
    // - Real integrations must use approved APIs, licensed feeds,
    //   partner integrations, or backend/serverless integrations.
    // - Keep API keys and tokens out of frontend code.
    const districtStyleEvents = mockEvents.filter((event) => event.source === 'district')
    return filterByInput(districtStyleEvents, input)
  }
}
