import React from 'react'
import NavBar from "@/components/nav-bar";
import Hero from "@/sections/hero";
import OurStory from "@/sections/our-story";
import Designers from "@/sections/designers";
import Appointments from "@/sections/appointments";

const Page = () => {
    return (
        <div>
            <NavBar />
            <Hero />
            <OurStory />
            <Designers/>
            <Appointments/>
        </div>
    )
}
export default Page
