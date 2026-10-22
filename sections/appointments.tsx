'use client'

import {Calendar, Clock, Pin} from "lucide-react";
import AppointmentForm from "@/components/appointment-form";

const Appointments = () => {
    return (
        <>
            <section className="section" id="appointments">
                <div className="wrap appt-grid grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <div className="appt-info">
                        <div className="kicker"><span className="num">02</span><span className="rule"></span>Appointments
                        </div>
                        <h2 className="section-heading appt-info-heading">Book your appointment.</h2>
                        <p className="section-description">
                            Appointments run 90 minutes and are limited to one bride at a time — book a few weeks ahead
                            where you can, especially on Saturdays.
                        </p>
                        <ul className="appt-list">
                            <li className="appt-list-item">
                                <Clock size={20} stroke="var(--color-accent)" strokeWidth={1.5}/>
                                <span className="section-description"><strong>90 minutes</strong>, one on one with your stylist.</span>
                            </li>
                            <li className="appt-list-item">
                                <Calendar size={20} stroke="var(--color-accent)" strokeWidth={1.5}/>
                                <span className="section-description">Open <strong>Wednesday–Saturday</strong></span></li>
                            <li className="appt-list-item">
                                <Pin size={20} stroke="var(--color-accent)" strokeWidth={1.5}/>
                                <span className="section-description">Save inspiration images beforehand.</span>
                            </li>
                        </ul>
                    </div>

                    <AppointmentForm/>
                </div>
            </section>

            <hr className="divider"/>
        </>
    )
}
export default Appointments
