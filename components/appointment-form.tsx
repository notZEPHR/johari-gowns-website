import {Controller, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Input} from "@base-ui/react";
import {z} from "zod";
import {useState} from "react";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {toast} from "sonner";
import {AppointmentSchema} from "@/lib/form-schemas";
import {formatPhoneNumber, normalizePhoneNumber} from "@/lib/utils";
import {Field, FieldError, FieldGroup, FieldLabel, FieldSet} from "@/components/ui/field";
import DatePicker from "@/components/date-picker";
import {Textarea} from "@/components/ui/textarea";
import {Button} from "@/components/ui/button";
import {Bars} from "@/components/bars";
import {createAppointment} from "@/lib/actions/mutations";
import TimePicker from "@/components/time-picker";

type AppointmentValues = z.input<typeof AppointmentSchema>

const AppointmentForm = () => {
    const [isCompleted, setIsCompleted] = useState(false)

    const { control, handleSubmit, reset, watch } = useForm<AppointmentValues>({
        resolver: zodResolver(AppointmentSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            date: "",
            time: "",
            notes: ""
        }
    });

    const queryClient = useQueryClient()

    const { mutate, isPending, isError } = useMutation({
        mutationFn: (values: AppointmentValues) => createAppointment(values),
        onMutate: () => {
            const toastId = toast.loading("Creating appointment...")
            return { toastId }
        },
        onSuccess: (_data, _values, context) => {
            toast.dismiss(context?.toastId)
            setIsCompleted(true)
            toast.success("Appointment created!")
            queryClient.invalidateQueries({ queryKey: ["appointments"] })
        },
        onError: (_error, _values, context) => {
            toast.dismiss(context?.toastId)
            toast.error("Error creating appointment!")
        }
    })

    const onSubmit = (values: AppointmentValues) => mutate(values)

    const onReset = () => {
        reset()
        setIsCompleted(false)
    }

    return (
        <>
            {!isCompleted ? (
                <form onSubmit={handleSubmit(onSubmit)} className="appt-form">
                    <FieldGroup>
                        <FieldSet className="space-y-2">
                            <div className="field-row">
                                <Controller
                                    name="firstName"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="firstName" className="font-normal text-[0.8rem] tracking-[0.02em] text-(--color-ink-soft)">
                                                First Name
                                            </FieldLabel>
                                            <Input
                                                {...field}
                                                type="text"
                                                id="firstName"
                                                placeholder="e.g Johari"
                                                className="input-field"
                                                aria-label="first name"
                                                aria-invalid={fieldState.invalid}
                                                aria-describedby={fieldState.invalid ? "first-name-error" : undefined}
                                            />
                                            {fieldState.invalid && (
                                                <FieldError id="first-name-error" errors={[fieldState.error]}/>
                                            )}
                                        </Field>
                                    )}
                                />

                                <Controller
                                    name="lastName"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="lastName" className="font-normal text-[0.8rem] tracking-[0.02em] text-(--color-ink-soft)">
                                                Last Name
                                            </FieldLabel>
                                            <Input
                                                {...field}
                                                type="text"
                                                id="lastName"
                                                placeholder="e.g Gowns"
                                                className="input-field"
                                                aria-label="last name"
                                                aria-invalid={fieldState.invalid}
                                                aria-describedby={fieldState.invalid ? "last-name-error" : undefined}
                                            />
                                            {fieldState.invalid && (
                                                <FieldError id="last-name-error" errors={[fieldState.error]}/>
                                            )}
                                        </Field>
                                    )}
                                />
                            </div>

                            <div className="field-row">
                                <Controller
                                    name="email"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="email" className="font-normal text-[0.8rem] tracking-[0.02em] text-(--color-ink-soft)">
                                                Email
                                            </FieldLabel>
                                            <Input
                                                {...field}
                                                type="text"
                                                id="email"
                                                placeholder="e.g joharigowns@gmail.com"
                                                className="input-field"
                                                aria-label="email"
                                                aria-invalid={fieldState.invalid}
                                                aria-describedby={fieldState.invalid ? "email-error" : undefined}
                                            />
                                            {fieldState.invalid && (
                                                <FieldError id="email-error" errors={[fieldState.error]}/>
                                            )}
                                        </Field>
                                    )}
                                />

                                <Controller
                                    name="phone"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="phone" className="font-normal text-[0.8rem] tracking-[0.02em] text-(--color-ink-soft)">
                                                Phone Number
                                            </FieldLabel>
                                            <Input
                                                {...field}
                                                type="text"
                                                id="phone"
                                                placeholder="e.g 000-000-0000"
                                                onChange={(e) => field.onChange(formatPhoneNumber(e.target.value))}
                                                maxLength={14}
                                                className="input-field"
                                                aria-label="phone number"
                                                aria-invalid={fieldState.invalid}
                                                aria-describedby={fieldState.invalid ? "phone-error" : undefined}
                                            />
                                            {fieldState.invalid && (
                                                <FieldError id="phone-error" errors={[fieldState.error]}/>
                                            )}
                                        </Field>
                                    )}
                                />
                            </div>

                            <div className="field-row">
                                <Controller
                                    name="date"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="date" className="font-normal text-[0.8rem] tracking-[0.02em] text-(--color-ink-soft)">
                                                Preferred Date
                                            </FieldLabel>
                                            <DatePicker
                                                value={field.value}
                                                onChange={field.onChange}
                                            />
                                            {fieldState.invalid && (
                                                <FieldError id="date-error" errors={[fieldState.error]}/>
                                            )}
                                        </Field>
                                    )}
                                />

                                <Controller
                                    name="time"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="time" className="font-normal text-[0.8rem] tracking-[0.02em] text-(--color-ink-soft)">
                                                Preferred Time
                                            </FieldLabel>
                                            <TimePicker
                                                value={field.value}
                                                onChange={field.onChange}
                                                date={watch("date")}
                                            />
                                            {fieldState.invalid && (
                                                <FieldError id="time-error" errors={[fieldState.error]}/>
                                            )}
                                        </Field>
                                    )}
                                />
                            </div>

                            <Controller
                                name="notes"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="notes" className="font-normal text-[0.8rem] tracking-[0.02em] text-(--color-ink-soft)">
                                            Preferred Time
                                        </FieldLabel>
                                        <Textarea
                                            {...field}
                                            placeholder="Wedding date, styles, guests joining you..."
                                            className="py-5.75 bg-white rounded-[5px] justify-start text-(--color-ink) border border-(--color-line) placeholder:text-[0.8rem]"/>
                                        {fieldState.invalid && (
                                            <FieldError id="notes-error" errors={[fieldState.error]}/>
                                        )}
                                    </Field>
                                )}
                            />
                        </FieldSet>
                    </FieldGroup>
                    <Field className="flex flex-col items-end gap-3 pt-4">
                        <Button
                            type="submit"
                            disabled={isPending}
                            className="rounded-lg w-full py-5 mt-6 bg-(--color-accent) hover:bg-(--color-accent)/70 text-[#FFFFFF] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-95 active:translate-y-0.5"
                        >
                            {isPending
                                ? <Bars className="h-6 w-8"/>
                                : 'Request appointment'
                            }
                        </Button>
                        {isError && (
                            <p className="text-sm text-destructive mt-2">Something went wrong - Please try again.</p>
                        )}
                    </Field>
                </form>
            ) : (
                <div className="confirm-panel" id="confirmPanel">
                    <div className="flex flex-col items-center">
                        <svg className="confirm-icon" width="52" height="52" viewBox="0 0 52 52">
                            <circle cx="26" cy="26" r="24" fill="none" stroke="var(--color-accent)" strokeWidth="1.4"/>
                            <path d="M16,27 L23,34 L37,18" fill="none" stroke="var(--color-accent)" strokeWidth="1.6"/>
                        </svg>
                        <h3 className="confirm-panel-heading">Request received</h3>
                        <p className="mx-auto confirm-panel-description">We'll confirm your slot by email shortly. Keep an eye out — replies
                            sometimes land in promotions or spam.</p>
                    </div>
                    <button onClick={onReset} type="button" className="btn btn-ghost">Request another appointment
                    </button>
                </div>
            )}
        </>
    )
}
export default AppointmentForm
