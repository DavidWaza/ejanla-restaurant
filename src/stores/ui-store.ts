import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { BookingType } from '@/features/booking/domain/booking'

export interface BookingPrefill {
  date?: string
  type?: BookingType
}

/** Cross-section UI state: the bag drawer and "jump to booking with this filled in". */
export const useUiStore = defineStore('ui', () => {
  const bagOpen = ref(false)
  const bookingPrefill = ref<BookingPrefill>({})
  /** Bumped on every request so the booking form reacts even to identical prefills. */
  const bookingRequest = ref(0)

  function openBag() {
    bagOpen.value = true
  }

  function requestBooking(prefill: BookingPrefill = {}) {
    bookingPrefill.value = prefill
    bookingRequest.value++
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return { bagOpen, bookingPrefill, bookingRequest, openBag, requestBooking }
})
