import { lazy, Suspense } from 'react';
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";

const About = lazy(() => import("./components/About.jsx"));
const Features = lazy(() => import("./components/Features.jsx"));
const Story = lazy(() => import("./components/Story.jsx"));
const Contact = lazy(() => import("./components/Contact.jsx"));
const Footer = lazy(() => import("./components/Footer.jsx"));

const App = () => {
    return (
        <main className="relative min-h-screen w-screen overflow-x-hidden">
            <Navbar/>
            <Hero />
            <Suspense fallback={null}><About /></Suspense>
            <Suspense fallback={null}><Features /></Suspense>
            <Suspense fallback={null}><Story/></Suspense>
            <Suspense fallback={null}><Contact/></Suspense>
            <Suspense fallback={null}><Footer/></Suspense>
        </main>
    )
}
export default App

