
import {useState} from "react";
import type { Matcher } from "react-day-picker";
import {format, parse} from "date-fns";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {Button} from "@/components/ui/button";
import {Skeleton} from "@/components/ui/skeleton";
import {Calendar} from "@/components/ui/calendar";
import {useQuery} from "@tanstack/react-query";
import {getBookedCountsForMonthAction, getBusinessHoursAction} from "@/lib/actions/queries";
import {capacityForDate, getBookingWindow, parseDate} from "@/lib/utils";
import {DATE_FORMAT} from "@/constants/utils";

type DatePickerProps = {
    value?: string;
    onChange: (date: string) => void;
    disabled?: boolean;
    disabledDates?: Matcher[];
};


const DatePicker = ({ value, onChange, disabled, disabledDates }: DatePickerProps) => {
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [visibleMonth, setVisibleMonth] = useState(new Date());


    const { data: bookedCounts = {}, isPending: countsPending, isFetching: countsFetching } = useQuery({
        queryKey: ["appointments", "counts", format(visibleMonth, "yyyy-MM")],
        queryFn: () => getBookedCountsForMonthAction(format(visibleMonth, "yyyy-MM")),
        staleTime: 60_000,
    });

    const { data: businessHours = [] } = useQuery({
        queryKey: ['business-hours'],
        queryFn: getBusinessHoursAction,
        staleTime: 5 * 60_000,
    })

    const isFullyBooked = (date: Date) => {
        const booked = bookedCounts[format(date, "yyyy-MM-dd")] ?? 0
        return booked >= capacityForDate(date, businessHours)
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const { start: windowStart, endMonth: windowEnd, lastBookableDay } = getBookingWindow(today);

    const selectedDate = parseDate(value);

    return (
        <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
            <PopoverTrigger
                disabled={disabled}
                render={
                    <Button
                        variant="outline"
                        data-empty={!value}
                        className="py-5.75 rounded-[5px] justify-start font-normal text-(--color-ink) border border-(--color-line) cursor-pointer"
                    />
                }
            >
                {selectedDate ? format(selectedDate, "PPP") : <span className="text-[0.8rem] text-muted-foreground">Pick a date</span>}
            </PopoverTrigger>
            <PopoverContent className="w-auto max-w-62.5 flex items-center justify-center p-1">
                <div className="relative">
                    <Calendar
                        mode="single"
                        month={visibleMonth}
                        onMonthChange={setVisibleMonth}
                        startMonth={windowStart}
                        endMonth={windowEnd}
                        selected={selectedDate}
                        onSelect={(selectedDate) => {
                            if (!selectedDate) return;

                            onChange(format(selectedDate, "yyyy-MM-dd"));
                            setCalendarOpen(false);
                        }}
                        disabled={[
                            { before: today },
                            { after: lastBookableDay },
                            isFullyBooked,
                            ...(disabledDates ?? [])
                        ]}
                    />
                    {(countsPending || countsFetching) && (
                        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-[5px] bg-white/50">
                            <span className="size-4 animate-spin rounded-full border-2 border-(--color-accent) border-t-transparent" />
                        </div>
                    )}
                </div>
            </PopoverContent>
        </Popover>
    )
}
export default DatePicker
