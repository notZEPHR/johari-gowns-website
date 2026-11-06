import {parseDateString, slotsForDate} from "@/lib/utils";
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {useQuery} from "@tanstack/react-query";
import {getBookedTimesForDateAction, getBusinessHoursAction} from "@/lib/actions/queries";

type TimePickerProps = {
    value?: string;
    onChange: (value: string) => void;
    date?: string;
    disabled?: boolean;
};

const TimePicker = ({ value, onChange, date, disabled }: TimePickerProps) => {
    const { data: bookedTimes = [], isFetching: timesFetching } = useQuery({
        queryKey: ["appointments", "times", date],
        queryFn: () => getBookedTimesForDateAction(date),
        enabled: !!date,
        staleTime: 30_000,
    })

    const { data: businessHours = [] } = useQuery({
        queryKey: ['business-hours'],
        queryFn: getBusinessHoursAction,
        staleTime: 5 * 60_000,
    })

    const options = date
        ? slotsForDate(parseDateString(date), businessHours).filter((h) => !bookedTimes.includes(h.value))
        : []
    return (
        <Select
            items={options}
            value={value}
            onValueChange={(v) => v && onChange(v)}
        >
            <SelectTrigger disabled={disabled || !date || timesFetching} className="py-5.75 bg-white rounded-[5px] justify-start text-(--color-ink) border border-(--color-line) cursor-pointer">
                <SelectValue className="text-[0.8rem]" placeholder={!date ? "Pick a date first" : timesFetching ? "Checking availability..." : "Select time"} />
            </SelectTrigger>
            <SelectContent className="pl-4 rounded-[5px]" alignItemWithTrigger={false} align="center">
                <SelectGroup>
                    {options.map((hour) => (
                        <SelectItem key={hour.value} value={hour.value}>
                            {hour.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
export default TimePicker
