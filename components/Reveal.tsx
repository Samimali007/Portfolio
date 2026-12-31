'use client';
import { ReactNode, useEffect, useRef } from 'react';

// Fades content in as it is reached. Content stays visible without JavaScript
// and for people who prefer reduced motion.
const Reveal = ({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (
            !el ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            el.getBoundingClientRect().top < window.innerHeight
        )
            return;

        el.classList.add('reveal');
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                el.classList.add('reveal-in');
                observer.disconnect();
            },
            { rootMargin: '0px 0px -8% 0px' },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
};

export default Reveal;
