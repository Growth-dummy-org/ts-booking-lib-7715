// TypeScript booking utility library (build variant 5)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-booking-token-123'

export interface BookingOptions {
  name: string
  owner?: any // 'any' weakens typing (smell)
}

export function createBooking(opts: BookingOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
