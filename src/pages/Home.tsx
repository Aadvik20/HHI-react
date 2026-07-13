import HeroSlider from "@/components/home/HeroSlider";
import NewsTicker from "@/components/home/NewsTicker";
import ChhrrdSection from "@/components/home/ChhrrdSection";
import Programs from "@/components/home/Programs";
import Infrastructure from "@/components/home/Infrastructure";
import Facilities from "@/components/home/Facilities";
import Resources from "@/components/home/Resources";
import Aboutus from "@/components/home/Aboutus";
import SliderLogo from "@/components/home/SliderLogo"
import Gallery from "@/components/home/Gallery";


function Home() {
    return (
        <div>
            <>

                <main>
                    <HeroSlider />
                    <NewsTicker />
                    <Aboutus />
                    <ChhrrdSection />
                    <Programs />
                    <Infrastructure />
                    <Facilities />
                    <Gallery />
                    <Resources />
                    <SliderLogo />
                    {/* <Contact /> */}
                </main>

            </>
        </div>
    );
}

export default Home;



