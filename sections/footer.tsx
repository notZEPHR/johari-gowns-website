import Link from "next/link"

const Footer = () => {
    return (
        <footer id="visit">
            <div className="wrap footer-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-15">
                <div className="footer-brand">
                    <span className="logo">Johari Gowns</span>
                    <p className="footer-description">A private bridal atelier. Twelve gowns became a few hundred, but the appointment stayed the same
                        size.</p>
                </div>

                <div>
                    <h5 className="footer-heading">Explore</h5>
                    <ul className="footer-lists">
                        <li><Link className="footer-nav" href="/#our-story">Our story</Link></li>
                        {/*<li><Link className="footer-nav" href="/#designers">Designers</Link></li>*/}
                        <li><Link className="footer-nav" href="/#collection">Collection</Link></li>
                        <li><Link className="footer-nav" href="/#appointments">Appointments</Link></li>
                        <li><Link className="footer-nav" href="/#about-us">About Us</Link></li>
                        <li><Link className="footer-nav" href="/contact-us">Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h5 className="footer-heading">Visit</h5>
                    <address className="footer-address">
                        <p>710 S E St, Broken bow<br/>NE, United States, 68822</p>
                    </address>
                    <div className="footer-hours">
                        <div><span>Sun – Tue</span><span>Closed</span></div>
                        <div><span>Wed – Fri</span><span>6 pm - 7 pm</span></div>
                        <div><span>Saturday</span><span>10 am – 4 pm</span></div>
                    </div>
                </div>

                <div>
                    <h5 className="footer-heading">Stay in the loop</h5>
                    <ul className="footer-lists">
                        <li><Link href="tel:+13088704287">+1 (308) 870-4287</Link></li>
                        <li><Link href="mailto:support@joharigowns.com">support@joharigowns.com</Link></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom wrap">
                <span>© 2026 Johari Gowns. All rights reserved.</span>
                <div className="footer-bottom-links">
                    <Link href="/privacy-policy">Privacy</Link>
                    <Link href="/terms-of-service">Terms</Link>
                </div>
            </div>
        </footer>
    )
}
export default Footer
