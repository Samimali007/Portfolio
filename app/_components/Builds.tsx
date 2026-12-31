import Reveal from '@/components/Reveal';
import { BUILDS } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';

const Builds = () => (
    <section className="relative pb-20 md:pb-28">
        <div className="container">
            <h2 className="text-2xl font-semibold">Also designed and built</h2>
            <p className="mt-2 text-muted-foreground">
                Working products where I wrote the code too.
            </p>
            <Reveal>
                <ul className="mt-8 grid gap-6 md:grid-cols-3">
                    {BUILDS.map((item) => (
                        <li key={item.title}>
                            <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex h-full flex-col bg-background-light p-6 hover:outline hover:outline-1 hover:outline-primary"
                            >
                                <h3 className="flex items-center justify-between text-xl font-semibold group-hover:text-primary transition-colors">
                                    {item.title}
                                    <ArrowUpRight
                                        size={20}
                                        aria-label="Opens in a new tab"
                                    />
                                </h3>
                                <p className="mt-2 mb-5 leading-relaxed text-muted-foreground">
                                    {item.text}
                                </p>
                                <p className="mt-auto text-sm text-muted-foreground">
                                    {item.stack}
                                </p>
                            </a>
                        </li>
                    ))}
                </ul>
            </Reveal>
        </div>
    </section>
);

export default Builds;
