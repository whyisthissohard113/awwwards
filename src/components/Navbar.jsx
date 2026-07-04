import { useEffect, useRef, useState } from "react";
import Button from "./Button.jsx";
import { TiLocationArrow } from "react-icons/ti";
import {useWindowScroll} from "react-use";
import gsap from "gsap";

const navItems = ["Nexus", "Vault", "Prologue", "About", "Contact"];

const Navbar = () => {
    const [isAudioPlaying, setIsAudioPlaying] = useState(false);
    const [isIndicatorActive, setIsIndicatorActive] = useState(false);

    const navContainerRef = useRef(null);
    const audioElementRef = useRef(null);
    const lastScrollY = useRef(0);

    const {y : currentScrollY } = useWindowScroll();

    useEffect(() => {
        const nav = navContainerRef.current;
        if (!nav) return;

        if (currentScrollY === 0) {
            nav.classList.remove("floating-nav");
            gsap.to(nav, { y: 0, opacity: 1, duration: 0.2 });
        } else if (currentScrollY > lastScrollY.current) {
            nav.classList.add("floating-nav");
            gsap.to(nav, { y: -100, opacity: 0, duration: 0.2 });
        } else if (currentScrollY < lastScrollY.current) {
            nav.classList.add("floating-nav");
            gsap.to(nav, { y: 0, opacity: 1, duration: 0.2 });
        }

        lastScrollY.current = currentScrollY;
    }, [currentScrollY]);

    const toggleAudioIndicator = () => {
        setIsAudioPlaying((prev) => !prev);
        setIsIndicatorActive((prev) => !prev);
    };

    useEffect(() => {
        const audio = audioElementRef.current;
        if (!audio) return;

        isAudioPlaying
            ? audio.play()
            : audio.pause();

        return () => {
            audio.pause();
        };
    }, [isAudioPlaying]);

    return (
        <div
            ref={navContainerRef}
            className="fixed top-4 inset-x-6 z-50 h-16 border-none transition-all duration-700"
        >
            <header className="absolute top-1/2 w-full -translate-y-1/2">
                <nav className="flex size-full items-center justify-between p-4">
                    <div className="flex items-center gap-7 ">
                        <img src="/img/logo.png" alt="logo" className="w-full" />

                        {/*<Button*/}
                        {/*    id="product-button"*/}
                        {/*    title="Products"*/}
                        {/*    rightIcon={<TiLocationArrow />}*/}
                        {/*    containerClass="bg-blue-50 md:flex hidden items-center justify-center gap-1"*/}
                        {/*/>*/}
                    </div>

                    <div className="flex h-full items-center">
                        <div className="hidden md:block">
                            {navItems.map((item) => (
                                <a
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    className="nav-hover-btn"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>

                        <button
                            onClick={toggleAudioIndicator}
                            className="ml-10 flex items-center space-x-0.5"
                        >
                            <audio
                                ref={audioElementRef}
                                className="hidden"
                                src="/audio/loop.mp3"
                                loop
                            />

                            {[1, 2, 3, 4].map((bar) => (
                                <div
                                    key={bar}
                                    className={`indicator-line ${
                                        isIndicatorActive ? "active" : ""
                                    }`}
                                    style={{ animationDelay: `${bar * 0.1}s` }}
                                />
                            ))}
                        </button>
                    </div>
                </nav>
            </header>
        </div>
    );
};

export default Navbar;
