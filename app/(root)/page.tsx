import React from 'react'
import Hero from "@/sections/hero";
import OurStory from "@/sections/our-story";
import Designers from "@/sections/designers";
import Appointments from "@/sections/appointments";
import AboutUs from "@/sections/about-us";

const Page = () => {
    return (
        <div>
            <Hero />
            <OurStory />
            <Designers/>
            <Appointments/>
            <AboutUs/>
        </div>
    )
}
export default Page
