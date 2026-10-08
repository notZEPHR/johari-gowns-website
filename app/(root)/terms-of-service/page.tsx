import LegalPage from "@/components/legal-page";

const TermsOfServicePage = () => {
    return (
        <LegalPage
            label="Terms of service"
            title="A simple understanding between us."
            intro="These terms explain the basic rules for using the Johari Gowns website and requesting an appointment with our atelier."
            updatedAt="October 8, 2026"
            sections={[
                {
                    number: "01",
                    title: "About Johari Gowns",
                    content: (
                        <p>
                            Johari Gowns is a private bridal atelier offering
                            wedding gown fittings and related bridal services.
                            Our website provides information about our
                            collections, designers, atelier, and appointment
                            availability.
                        </p>
                    ),
                },

                {
                    number: "02",
                    title: "Using our website",
                    content: (
                        <>
                            <p>
                                You agree to use this website only for lawful
                                purposes and in a way that does not interfere
                                with the operation, security, or availability
                                of the website.
                            </p>

                            <p>
                                You must not attempt to gain unauthorized
                                access to our systems, introduce malicious
                                software, interfere with website functionality,
                                or use the website for fraudulent or abusive
                                purposes.
                            </p>
                        </>
                    ),
                },

                {
                    number: "03",
                    title: "Appointments",
                    content: (
                        <>
                            <p>
                                Appointments are subject to availability and
                                are requested through the booking form on our
                                website.
                            </p>

                            <p>
                                When you submit an appointment request, you
                                agree to provide accurate and current
                                information so that we can contact you and
                                prepare for your visit.
                            </p>

                            <p>
                                Appointment availability may change, and we
                                reserve the right to contact you if an issue
                                arises with your requested appointment.
                            </p>
                        </>
                    ),
                },

                {
                    number: "04",
                    title: "Appointment duration",
                    content: (
                        <p>
                            Bridal fitting appointments are scheduled for the
                            duration indicated by Johari Gowns. Please arrive
                            on time so that you can enjoy the full experience
                            of your appointment.
                        </p>
                    ),
                },

                {
                    number: "05",
                    title: "Our collections",
                    content: (
                        <p>
                            Images, descriptions, designer names, gowns,
                            fabrics, colors, prices, and other collection
                            information displayed on the website are provided
                            for general informational purposes. Availability
                            may vary, and not every gown shown online will
                            necessarily be available at every appointment.
                        </p>
                    ),
                },

                {
                    number: "06",
                    title: "Intellectual property",
                    content: (
                        <p>
                            Unless otherwise stated, the content of this
                            website — including its text, branding, logos,
                            photographs, graphics, design, and other original
                            materials — belongs to or is used by Johari Gowns
                            with permission and may not be copied, reproduced,
                            modified, distributed, or commercially exploited
                            without appropriate authorization.
                        </p>
                    ),
                },

                {
                    number: "07",
                    title: "Third-party services",
                    content: (
                        <p>
                            Our website may rely on third-party services for
                            hosting, appointment processing, communications,
                            analytics, or other functionality. Those services
                            may have their own terms and policies, and your use
                            of those services may also be subject to their
                            respective terms.
                        </p>
                    ),
                },

                {
                    number: "08",
                    title: "Website availability",
                    content: (
                        <p>
                            We aim to keep the website available and
                            functioning properly, but we do not guarantee that
                            it will always be available, uninterrupted,
                            error-free, or free from security vulnerabilities.
                        </p>
                    ),
                },

                {
                    number: "09",
                    title: "Changes to these terms",
                    content: (
                        <p>
                            We may update these Terms of Service from time to
                            time as our website, services, or business
                            develops. Any updated terms will be posted on this
                            page together with a revised effective date.
                        </p>
                    ),
                },

                {
                    number: "10",
                    title: "Contact us",
                    content: (
                        <>
                            <p>
                                If you have questions about these Terms of
                                Service, please contact Johari Gowns.
                            </p>

                            <p>
                                <strong>Email:</strong>{" "}
                                hello@joharigowns.com
                            </p>
                        </>
                    ),
                },
            ]}
        />
    );
};

export default TermsOfServicePage;