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
import {Checkbox} from "@/components/ui/checkbox";
import Link from "next/link";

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
            notes: "",
            marketingSmsConsent: false,
            termsConsent: false,
        }
    });

    const queryClient = useQueryClient()

    const isConsented = watch("termsConsent")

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
    // const onSubmit = () => {
    //     toast.info("Appointments are disabled while email verification system is pending approval")
    // }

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
                                            <FieldLabel htmlFor="firstName" className="field-label">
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
                                                disabled={isPending}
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
                                            <FieldLabel htmlFor="lastName" className="field-label">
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
                                                disabled={isPending}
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
                                            <FieldLabel htmlFor="email" className="field-label">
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
                                                disabled={isPending}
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
                                            <FieldLabel htmlFor="phone" className="field-label">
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
                                                disabled={isPending}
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
                                            <FieldLabel htmlFor="date" className="field-label">
                                                Preferred Date
                                            </FieldLabel>
                                            <DatePicker
                                                value={field.value}
                                                onChange={field.onChange}
                                                disabled={isPending}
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
                                            <FieldLabel htmlFor="time" className="field-label">
                                                Preferred Time
                                            </FieldLabel>
                                            <TimePicker
                                                value={field.value}
                                                onChange={field.onChange}
                                                date={watch("date")}
                                                disabled={isPending}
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
                                        <FieldLabel htmlFor="notes" className="field-label">
                                            Anything else you want us to know
                                        </FieldLabel>
                                        <Textarea
                                            {...field}
                                            placeholder="Wedding date, styles, guests joining you..."
                                            disabled={isPending}
                                            className="py-5.75 bg-white rounded-[5px] justify-start text-(--color-ink) border border-(--color-line) placeholder:text-[0.8rem]"/>
                                        {fieldState.invalid && (
                                            <FieldError id="notes-error" errors={[fieldState.error]}/>
                                        )}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="marketingSmsConsent"
                                control={control}
                                render={({ field }) => (
                                    <div className="mt-3 flex items-start gap-3">
                                        <Checkbox
                                            id="marketingSmsConsent"
                                            checked={field.value ?? false}
                                            disabled={isPending}
                                            onCheckedChange={(checked) =>
                                                field.onChange(checked)
                                            }
                                            className="mt-0.5 size-4 shrink-0 rounded-[3px] border-(--color-line) data-[state=checked]:bg-(--color-accent) data-[state=checked]:border-(--color-accent)"
                                        />

                                        <label
                                            htmlFor="marketingSmsConsent"
                                            className="cursor-pointer font-normal text-[0.72rem] leading-relaxed text-(--color-ink-soft)"
                                        >
                                            I agree to receive sms notifications from
                                            Johari Gowns about my appointment. Consent is optional. <strong>Message and
                                            data rates may apply</strong>. Reply <strong>STOP</strong> to opt out.
                                            For help contact us at <Link className="underline" href="mailto:support@joharigowns.com">support@joharigowns.com</Link>.
                                        </label>
                                    </div>
                                )}
                            />

                            <Controller
                                name="termsConsent"
                                control={control}
                                render={({ field }) => (
                                    <div className="mt-3 flex items-start gap-3">
                                        <Checkbox
                                            id="termsConsent"
                                            checked={field.value ?? false}
                                            disabled={isPending}
                                            onCheckedChange={(checked) =>
                                                field.onChange(checked)
                                            }
                                            className="mt-0.5 size-4 shrink-0 rounded-[3px] border-(--color-line) data-[state=checked]:bg-(--color-accent) data-[state=checked]:border-(--color-accent)"
                                        />

                                        <FieldLabel
                                            htmlFor="termsConsent"
                                            className="cursor-pointer font-normal text-[0.72rem] leading-relaxed text-(--color-ink-soft) inline"
                                        >
                                            I have read and agree to the <Link href="/terms-of-service" className="underline">Terms of Service</Link> and <a href="/privacy-policy" className="underline">Privacy Policy</a>.
                                        </FieldLabel>
                                    </div>
                                )}
                            />
                        </FieldSet>
                    </FieldGroup>
                    <Field className="flex flex-col items-end gap-3 pt-4">
                        <Button
                            type="submit"
                            disabled={isPending || !isConsented}
                            className="rounded-lg w-full py-5 mt-6 bg-(--color-accent) hover:bg-(--color-accent)/70 text-[#FFFFFF] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-95 active:translate-y-0.5"
                        >
                            {isPending
                                ? <Bars className="h-6 w-8"/>
                                : 'Book appointment'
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
                    <button onClick={onReset} type="button" className="btn btn-ghost">Book another appointment
                    </button>
                </div>
            )}
        </>
    )
}
export default AppointmentForm
