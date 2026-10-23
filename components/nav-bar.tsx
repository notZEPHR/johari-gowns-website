'use client'

import { useEffect, useState } from "react";
import Link from "next/link";
import {Button} from "@/components/ui/button";
import Image from "next/image";

const NavBar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const links = [
        { name: "Our Story", href: "/#our-story" },
        // { name: "Designers", href: "/#designers" },
        { name: "Gallery", href: "/#collection" },
        { name: "Appointments", href: "/#appointments" },
        { name: "About Us", href: "/#about-us" },
        { name: "Contact Us", href: "/contact-us" },
    ]

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <>
            <header
                id="siteNav"
                className={
                    `site-nav
                    ${isScrolled
                        ? "border-(--color-line) bg-[rgba(250,246,240,0.92)] backdrop-blur-[10px]"
                        : ""
                    }`
                }
            >
                <div className="wrap nav-inner">
                    <div className="flex items-center gap-5">
                        <Image
                            src='/images/logo.png'
                            alt="Johari Gowns Logo"
                            width={60}
                            height={60}
                        />
                        <Link
                            href="/#hero"
                            className="hidden md:flex logo"
                        >
                            Johari Gowns
                        </Link>
                    </div>

                    <ul className="nav-links">
                        {links.map((link) => (
                            <li key={link.href}>
                                <Link className="nav-link" href={link.href}>
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="nav-cta">
                        <Link
                            href="/#appointments"
                            className="btn btn-solid nav-btn"
                        >
                            Book appointment
                        </Link>

                        <Button
                            type="button"
                            id="menuToggle"
                            aria-label="Open menu"
                            aria-expanded={isMenuOpen}
                            onClick={() => setIsMenuOpen(true)}
                            className="menu-toggle"
                        >
                            <span className="menu-toggle-span" />
                            <span className="menu-toggle-span" />
                        </Button>
                    </div>
                </div>
            </header>

            <div
                id="mobileMenu"
                className={`
                    mobile-menu
                    transform
                    transition-transform
                    duration-500
                    ease-[cubic-bezier(.2,.7,.2,1)]
                    ${isMenuOpen ? "translate-y-0" : "-translate-y-full"}
                `}
            >
                <div className="mobile-menu-top">
                    <Image
                        src='/images/logo.png'
                        alt="Johari Gowns Logo"
                        width={60}
                        height={60}
                    />

                    <Button
                        type="button"
                        id="menuClose"
                        aria-label="Close menu"
                        onClick={closeMenu}
                        className="menu-toggle flex!"
                    >
                        <span className="menu-toggle-span rotate-45 translate-x-0.5 translate-y-0.5" />

                        <span className="menu-toggle-span -rotate-45 translate-x-0.5 -translate-y-0.5 -mt-1.5" />
                    </Button>
                </div>

                <nav className="mt-15 flex flex-col gap-5 items-start">
                    {links.map((link) => (
                        <div key={link.href} className="w-full mb-5">
                            <Link
                                className="mobile-nav-link"
                                href={link.href}
                                onClick={closeMenu}
                            >
                                {link.name}
                            </Link>
                            <div className="divider w-full mt-5"></div>
                        </div>
                    ))}
                </nav>

                <Link
                    href="/#appointments"
                    className="btn btn-solid mt-7.5 self-start"
                    onClick={closeMenu}
                >
                    Book appointment
                </Link>

                <div id="top" />
            </div>
        </>
    )
}
export default NavBar