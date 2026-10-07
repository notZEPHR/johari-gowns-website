import {dehydrate, HydrationBoundary, QueryClient} from "@tanstack/react-query";


export default function RootLayout({ children }: LayoutProps<"/">) {
    const queryClient = new QueryClient()

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            {children}
        </HydrationBoundary>
    );
}
