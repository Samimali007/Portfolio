import AboutMe from './_components/AboutMe';
import Banner from './_components/Banner';
import Builds from './_components/Builds';
import CaseStudies from './_components/CaseStudies';
import Process from './_components/Process';

export default function Home() {
    return (
        <>
            <Banner />
            <CaseStudies />
            <Process />
            <AboutMe />
            <Builds />
        </>
    );
}
