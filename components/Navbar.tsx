'use client';
import { GENERAL_INFO } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const MENU_LINKS = [
    { name: 'Work', url: '/#work' },
    { name: 'Process', url: '/#process' },
    { name: 'About', url: '/#about' },
    { name: 'Contact', url: '#contact' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) =>
            e.key === 'Escape' && setIsOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <header className="sticky top-0 z-20 border-b bg-background">
            <div className="container flex h-16 items-center justify-between">
                <Link
                    href="/"
                    className="font-anton text-2xl hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                >
                    Sami Mali
                </Link>

                <button
                    className="md:hidden size-11 -mr-2.5 inline-flex items-center justify-center"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-controls="main-menu"
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>

                <nav
                    id="main-menu"
                    aria-label="Main"
                    className={cn(
                        'max-md:absolute max-md:inset-x-0 max-md:top-full max-md:border-b max-md:bg-background max-md:px-4 max-md:pb-5',
                        { 'max-md:hidden': !isOpen },
                    )}
                >
                    <ul className="flex max-md:flex-col md:items-center md:gap-8">
                        {MENU_LINKS.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.url}
                                    onClick={() => setIsOpen(false)}
                                    className="flex h-12 items-center max-md:text-xl hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <a
                                href={GENERAL_INFO.resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-12 items-center max-md:text-xl text-primary hover:underline underline-offset-4"
                            >
                                Resume
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
