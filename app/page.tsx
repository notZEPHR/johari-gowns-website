import React from 'react'
import NavBar from "@/components/nav-bar";
import Hero from "@/sections/hero";
import OurStory from "@/sections/our-story";
import Designers from "@/sections/designers";

const Page = () => {
    return (
        <div>
            <NavBar />
            <Hero />
            <OurStory />
            <Designers/>
        </div>
    )
}
export default Page
