import {dehydrate, HydrationBoundary, QueryClient} from "@tanstack/react-query";
import ScrollToTop from "@/components/scroll-to-top";
import Footer from "@/sections/footer";
import NavBar from "@/components/nav-bar";


export default function RootLayout({ children }: LayoutProps<"/">) {
    const queryClient = new QueryClient()

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <NavBar/>
            {children}
            <ScrollToTop/>
            <Footer/>
        </HydrationBoundary>
    );
}
