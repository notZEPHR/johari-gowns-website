"use client";

import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldSet,
} from "@/components/ui/field";

import { ContactSchema } from "@/lib/form-schemas";
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {Input} from "@base-ui/react";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createAppointment, sendContactMessage} from "@/lib/actions/mutations";
import {toast} from "sonner";
import {useState} from "react";
import {formatPhoneNumber} from "@/lib/utils";
import {MessageSubject} from "@/types/utils";
import {Bars} from "@/components/bars";
import {cn} from "cn";
import {Checkbox} from "@/components/ui/checkbox";
import { Label } from "./ui/label";
import Link from "next/link";

type ContactValues = z.input<typeof ContactSchema>;

const ContactForm = () => {
    const [isCompleted, setIsCompleted] = useState(false)

    const {
        control,
        handleSubmit,
        reset,
        watch
    } = useForm<ContactValues>({
        resolver: zodResolver(ContactSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            subject: "collections",
            message: "",
            marketingSmsConsent: false
        },
    });

    const options = [
        { label: "Our collections", value: "collections" },
        { label: "Appointment enquiry", value: "appointment" },
        { label: "Finding a gown", value: "gown" },
        { label: "General enquiry", value: "general" },
        { label: "Something else", value: "other" },
    ];

    const appointment = watch("subject") === "appointment"
    const isConsented = watch("termsConsent")

    const queryClient = useQueryClient();

    const { mutate, isPending, isError } = useMutation({
        mutationFn: (values: ContactValues) => sendContactMessage(values),
        onMutate: () => {
            const toastId = toast.loading("Sending Message...")
            return { toastId }
        },
        onSuccess: (_data, _values, context) => {
            toast.dismiss(context?.toastId)
            setIsCompleted(true)
            toast.success("Message sent!")
            queryClient.invalidateQueries({ queryKey: ["messages"] })
        },
        onError: (_error, _values, context) => {
            toast.dismiss(context?.toastId)
            toast.error("Error sending message!")
        }
    })

    const onSubmit = (values: ContactValues) => mutate(values)
    // const onSubmit = (values: ContactValues) => {
    //     console.log(values)
    // }

    const onReset = () => {
        reset()
        setIsCompleted(false)
    }

    return (
        <>
            {!isCompleted ? (
                <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
                    <FieldGroup>
                        <FieldSet className="space-y-2">
                            <div className="field-row">
                                <Controller
                                    name="firstName"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel
                                                htmlFor="firstName"
                                                className="field-label"
                                            >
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
                                                aria-describedby={
                                                    fieldState.invalid
                                                        ? "first-name-error"
                                                        : undefined
                                                }
                                            />

                                            {fieldState.invalid && (
                                                <FieldError
                                                    id="first-name-error"
                                                    errors={[fieldState.error]}
                                                />
                                            )}
                                        </Field>
                                    )}
                                />

                                <Controller
                                    name="lastName"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel
                                                htmlFor="lastName"
                                                className="field-label"
                                            >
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
                                                aria-describedby={
                                                    fieldState.invalid
                                                        ? "last-name-error"
                                                        : undefined
                                                }
                                            />

                                            {fieldState.invalid && (
                                                <FieldError
                                                    id="last-name-error"
                                                    errors={[fieldState.error]}
                                                />
                                            )}
                                        </Field>
                                    )}
                                />
                            </div>

                            <Controller
                                name="email"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel
                                            htmlFor="email"
                                            className="field-label"
                                        >
                                            Email
                                        </FieldLabel>

                                        <Input
                                            {...field}
                                            type="email"
                                            id="email"
                                            placeholder="e.g joharigowns@gmail.com"
                                            className="input-field"
                                            aria-label="email"
                                            aria-invalid={fieldState.invalid}
                                            aria-describedby={
                                                fieldState.invalid
                                                    ? "email-error"
                                                    : undefined
                                            }
                                        />

                                        {fieldState.invalid && (
                                            <FieldError
                                                id="email-error"
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="phone"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel
                                            htmlFor="phone"
                                            className="field-label"
                                        >
                                            Phone Number
                                        </FieldLabel>

                                        <Input
                                            {...field}
                                            type="tel"
                                            id="phone"
                                            placeholder="e.g 000-000-0000"
                                            onChange={(e) => field.onChange(formatPhoneNumber(e.target.value))}
                                            className="input-field"
                                            aria-label="phone number"
                                            aria-invalid={fieldState.invalid}
                                            aria-describedby={
                                                fieldState.invalid
                                                    ? "phone-error"
                                                    : undefined
                                            }
                                        />

                                        {fieldState.invalid && (
                                            <FieldError
                                                id="phone-error"
                                                errors={[fieldState.error]}
                                            />
                                        )}
                                    </Field>
                                )}
                            />

                            <div>
                                <Controller
                                    name="subject"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel
                                                htmlFor="subject"
                                                className="field-label"
                                            >
                                                What can we help with?
                                            </FieldLabel>

                                            <Select
                                                items={options}
                                                value={field.value}
                                                onValueChange={(value) => {
                                                    if (value) {
                                                        field.onChange(value);
                                                    }
                                                }}
                                            >
                                                <SelectTrigger
                                                    id="subject"
                                                    aria-invalid={fieldState.invalid}
                                                    className="py-5.75 bg-white rounded-[5px] justify-start text-(--color-ink) border border-(--color-line) cursor-pointer"
                                                >
                                                    <SelectValue
                                                        className="text-[0.8rem]"
                                                        placeholder="Select an enquiry"
                                                    />
                                                </SelectTrigger>

                                                <SelectContent
                                                    className="pl-4 rounded-[5px]"
                                                    alignItemWithTrigger={false}
                                                    align="center"
                                                >
                                                    <SelectGroup>
                                                        {options.map((option) => (
                                                            <SelectItem
                                                                key={option.value}
                                                                value={option.value}
                                                                className="cursor-pointer"
                                                            >
                                                                {option.label}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectGroup>
                                                </SelectContent>
                                            </Select>

                                            {fieldState.invalid && (
                                                <FieldError
                                                    errors={[fieldState.error]}
                                                />
                                            )}
                                        </Field>
                                    )}
                                />
                                <div className={cn(
                                    "font-sans gap-3 mt-2 items-center text-[0.72rem] text-(--color-ink-soft)",
                                    appointment ? "flex" : "hidden"
                                )}><span className="dot"></span> For booking appointments please book a fitting
                                </div>
                            </div>

                            <Controller
                                name="message"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel
                                            htmlFor="message"
                                            className="field-label"
                                        >
                                            Message
                                        </FieldLabel>

                                        <Textarea
                                            {...field}
                                            id="message"
                                            placeholder="Tell us a little about what you have in mind..."
                                            className="min-h-[145px] py-5.75 bg-white rounded-[5px] justify-start text-(--color-ink) border border-(--color-line) placeholder:text-[0.8rem]"
                                            aria-invalid={fieldState.invalid}
                                        />

                                        {fieldState.invalid && (
                                            <FieldError
                                                id="message-error"
                                                errors={[fieldState.error]}
                                            />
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
                                            onCheckedChange={(checked) =>
                                                field.onChange(checked)
                                            }
                                            className="mt-0.5 size-4 shrink-0 rounded-[3px] border-(--color-line) data-[state=checked]:bg-(--color-accent) data-[state=checked]:border-(--color-accent)"
                                        />

                                        <label
                                            htmlFor="marketingSmsConsent"
                                            className="cursor-pointer font-normal text-[0.72rem] leading-relaxed text-(--color-ink-soft)"
                                        >
                                            I agree to receive promotional SMS messages from
                                            Johari Gowns about new collections, special offers,
                                            and bridal events. Consent is optional. <strong>Message and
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
                                            onCheckedChange={(checked) =>
                                                field.onChange(checked)
                                            }
                                            className="mt-0.5 size-4 shrink-0 rounded-[3px] border-(--color-line) data-[state=checked]:bg-(--color-accent) data-[state=checked]:border-(--color-accent)"
                                        />

                                        <FieldLabel
                                            htmlFor="termsConsent"
                                            className="cursor-pointer font-normal text-[0.72rem] leading-relaxed text-(--color-ink-soft)"
                                        >
                                            I have read and agree to the <Link href="/terms" className="underline">Terms of Service</Link> and <a href="/privacy" className="underline">Privacy Policy</a>.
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
                                : 'Send Message'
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
                        <svg
                            className="confirm-icon"
                            width="52"
                            height="52"
                            viewBox="0 0 52 52"
                        >
                            <circle
                                cx="26"
                                cy="26"
                                r="24"
                                fill="none"
                                stroke="var(--color-accent)"
                                strokeWidth="1.4"
                            />
                            <path
                                d="M16,27 L23,34 L37,18"
                                fill="none"
                                stroke="var(--color-accent)"
                                strokeWidth="1.6"
                            />
                        </svg>

                        <h3 className="confirm-panel-heading">
                            Message received
                        </h3>

                        <p className="mx-auto confirm-panel-description">
                            Thank you for reaching out. We&apos;ve received your message and
                            will get back to you by email as soon as we can.
                        </p>
                    </div>

                    <button
                        onClick={onReset}
                        type="button"
                        className="btn btn-ghost"
                    >
                        Send another message
                    </button>
                </div>
            )}
        </>
    );
};

export default ContactForm;