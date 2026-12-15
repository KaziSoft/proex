import Carousel from "./components/carousel/Carousel";
import Pricing from "./components/pricing/Pricing";
import RecentProjects from "./components/RecentProjects";
import Services from "./components/services/Services";

export default function Home() {
    return (
        <>
            <Carousel />
            <RecentProjects />
            <Services />
            <Pricing />
        </>
    );
}