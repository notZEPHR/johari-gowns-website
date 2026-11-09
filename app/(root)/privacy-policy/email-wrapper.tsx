'use client'

import React from 'react'
import {Button} from "@/components/ui/button";
import {
    appointmentEmail,
    appointmentNotificationEmail,
    contactMessageConfirmationEmail,
    contactMessageEmail, getEmailDetails
} from "@/lib/actions/emails";
import {Appointment, ContactMessage, MessageSubject, SmsNotification} from "@/types/utils";
import {sendSmsNotification} from "@/lib/actions/sms-notifications";

const EmailWrapper = () => {
    const appointment: Omit<Appointment, "id"> = {
        firstName: "Zachariah",
        lastName: " Benjamin",
        email: "zakariarodrick69@gmail.com",
        // email: "admin@joharigowns.com",
        phone: "(074)-271-8787",
        date: "Saturday, 09 October 2026",
        time: "10:00 AM",
        notes: "I will be arriving with two guest"
    };

    const contact: Omit<ContactMessage, "id"> = {
        firstName: "Zachariah",
        lastName: " Benjamin",
        // email: "zakariabenjamen@gmail.com",
        email: "admin@joharigowns.com",
        phone: "(074)-271-8787",
        subject: "General enquiry" as MessageSubject,
        message: "Do you do custom bridal gowns from fabric provided by the client?"
    };

    const message: SmsNotification = {
        contentSid: "HX19110a0752a4ffc9921ea13fe5eed40b",
        contentVariables: {"1": "Owen"},
        messagingServiceSid: "MG38ecf460dbfe4035bb7b0974c5486348",
        to: "+14692466072"
    }

    return (
        <div className="wrap section">
            <Button className="btn btn-solid" onClick={() => appointmentEmail(appointment)}>Send Appointment Email</Button>
            <Button className="btn btn-solid" onClick={() => appointmentNotificationEmail(appointment)}>Send Appointment Notification Email</Button>
            <Button className="btn btn-solid" onClick={() => contactMessageEmail(contact)}>Send Contact Message Email</Button>
            <Button className="btn btn-solid" onClick={() => contactMessageConfirmationEmail(contact)}>Send Contact Message Confirmation Email</Button>
            <Button className="btn btn-solid" onClick={() =>sendSmsNotification(message)}>Send SMS Notification</Button>
            <Button className="btn btn-solid" onClick={() =>getEmailDetails("b19e8c9e-394d-4e16-a553-f2b7eb9d904d")}>Fetch email details</Button>
        </div>
    )
}
export default EmailWrapper
