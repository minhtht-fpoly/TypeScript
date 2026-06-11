import React from "react";
import { Link } from "react-router-dom";

export default function Header() {

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/" },
        { name: "Contact", path: "/" },
        { name: "About", path: "/" },
    ];

    const [isScrolled, setIsScrolled] = React.useState(false);
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    React.useEffect(() => {

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, []);

    return (
        <>
        <nav
            className={`
                fixed top-0 left-0 w-full z-50
                flex items-center justify-between
                px-4 md:px-16 lg:px-24 xl:px-32
                transition-all duration-500
                ${isScrolled
                    ? "bg-white/80 shadow-md text-gray-700 backdrop-blur-lg py-3 md:py-4"
                    : "bg-indigo-500 py-4 md:py-6"
                }
            `}
        >

            {/* Logo */}
            <a
                href="https://prebuiltui.com"
                className="flex items-center gap-2"
            >

                <svg
                    width="157"
                    height="40"
                    viewBox="0 0 157 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-9 ${isScrolled ? "invert opacity-80" : ""}`}
                >

                    <path
                        d="M47.904 28.28q-1.54 0-2.744-.644a5.1 5.1 0 0 1-1.904-1.82q-.672-1.148-.672-2.604v-3.864q0-1.456.7-2.604a4.9 4.9 0 0 1 1.904-1.792q1.204-.672 2.716-.672 1.82 0 3.276.952a6.44 6.44 0 0 1 2.324 2.52q.868 1.567.868 3.556 0 1.96-.868 3.556a6.5 6.5 0 0 1-2.324 2.492q-1.456.924-3.276.924"
                        fill="#F5F5F5"
                    />

                    <path
                        d="m8.75 11.3 6.75 3.884 6.75-3.885M8.75 34.58v-7.755L2 22.939m27 0-6.75 3.885v7.754M2.405 15.408 15.5 22.954l13.095-7.546M15.5 38V22.939M29 28.915V16.962a2.98 2.98 0 0 0-1.5-2.585L17 8.4a3.01 3.01 0 0 0-3 0L3.5 14.377A3 3 0 0 0 2 16.962v11.953A2.98 2.98 0 0 0 3.5 31.5L14 37.477a3.01 3.01 0 0 0 3 0L27.5 31.5a3 3 0 0 0 1.5-2.585"
                        stroke="#F5F5F5"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                </svg>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-4 lg:gap-8">

                {navLinks.map((link, i) => (
                    <a
                        key={i}
                        href={link.path}
                        className={`
                            group flex flex-col gap-0.5
                            ${isScrolled ? "text-gray-700" : "text-white"}
                        `}
                    >
                        {link.name}

                        <div
                            className={`
                                h-0.5 w-0
                                transition-all duration-300
                                group-hover:w-full
                                ${isScrolled ? "bg-gray-700" : "bg-white"}
                            `}
                        />
                    </a>
                ))}

                <button
                    className={`
                        border px-4 py-1 text-sm font-light
                        rounded-full cursor-pointer transition-all
                        ${isScrolled ? "text-black" : "text-white"}
                    `}
                >
                    New Launch
                </button>

            </div>

            {/* Desktop Right */}
            <div className="hidden md:flex items-center gap-4">

                <svg
                    className={`
                        h-6 w-6 text-white transition-all duration-500
                        ${isScrolled ? "invert" : ""}
                    `}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>

                <Link to={"/register"}>
                    <button
                        className={`
                            px-8 py-2.5 rounded-full ml-4
                            transition-all duration-500
                            ${isScrolled
                                ? "text-white bg-black"
                                : "bg-white text-black"
                            }
                        `}
                    >
                        Login
                    </button>
                </Link>

            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-3 md:hidden">

                <svg
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className={`
                        h-6 w-6 cursor-pointer
                        ${isScrolled ? "invert" : ""}
                    `}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                >
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="18" x2="20" y2="18" />
                </svg>

            </div>

            {/* Mobile Menu */}
            <div
                className={`
                    fixed top-0 left-0 w-full h-screen bg-white
                    flex flex-col items-center justify-center gap-6
                    text-base font-medium text-gray-800
                    transition-all duration-500 md:hidden
                    ${isMenuOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                    }
                `}
            >

                <button
                    className="absolute top-4 right-4"
                    onClick={() => setIsMenuOpen(false)}
                >

                    <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>

                </button>

                {navLinks.map((link, i) => (
                    <a
                        key={i}
                        href={link.path}
                        onClick={() => setIsMenuOpen(false)}
                    >
                        {link.name}
                    </a>
                ))}

                <button
                    className="
                        border px-4 py-1 text-sm font-light
                        rounded-full cursor-pointer
                    "
                >
                    New Launch
                </button>

                <button
                    className="
                        bg-black text-white
                        px-8 py-2.5 rounded-full
                    "
                >
                    Login
                </button>

            </div>

        </nav>
        <div className="pt-[75px]"></div>
        </>
        
    );
}