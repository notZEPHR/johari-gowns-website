'use server'

import {fetchBookedCountsForMonth, fetchBookedTimesForDate, fetchBusinessHours} from "@/lib/dal/queries";

export const getBookedCountsForMonthAction = async (month: string) => {
    try {
        return fetchBookedCountsForMonth(month)
    } catch (e) {
        console.error('Error fetching booked counts for month', e)
        throw e
    }
}

export const getBusinessHoursAction = async () => {
    try {
        return fetchBusinessHours()
    } catch (e) {
        console.error("Error fetching business hours", e)
        throw e
    }
}

export const getBookedTimesForDateAction = async (date?: string) => {
    try {
        return fetchBookedTimesForDate(date)
    } catch (e) {
        console.error("Error fetching booked times for date", e)
        throw e
    }
}