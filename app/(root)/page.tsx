import React from 'react'
import Hero from "@/sections/hero";
import OurStory from "@/sections/our-story";
import Designers from "@/sections/designers";
import Appointments from "@/sections/appointments";
import AboutUs from "@/sections/about-us";
import Collection from "@/sections/collection";

const Page = () => {
    return (
        <div>
            <Hero />
            <OurStory />
            {/*<Designers/>*/}
            <Collection/>
            <Appointments/>
            {/*<AboutUs/>*/}
        </div>
    )
}
export default Page
