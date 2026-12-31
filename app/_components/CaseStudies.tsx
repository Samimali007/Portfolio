import Reveal from '@/components/Reveal';
import SectionTitle from '@/components/SectionTitle';
import { CASE_STUDIES } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const CaseStudies = () => (
    <section id="work" className="relative scroll-mt-16 py-20 md:py-28">
        <div className="container">
            <SectionTitle title="Selected work" />

            <div className="space-y-20 md:space-y-28">
                {CASE_STUDIES.map((project, index) => (
                    <Reveal key={project.slug}>
                        <Link
                            href={`/projects/${project.slug}`}
                            className="group block"
                        >
                            <div className="overflow-hidden">
                                <Image
                                    src={project.cover.src}
                                    width={project.cover.width}
                                    height={project.cover.height}
                                    alt={project.cover.text}
                                    sizes="(min-width: 1148px) 1116px, 100vw"
                                    priority={index === 0}
                                    className="w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.02]"
                                />
                            </div>
                            <div className="mt-6 grid md:grid-cols-[1fr_1fr] gap-x-10 gap-y-3">
                                <div>
                                    <h3 className="font-anton text-3xl md:text-5xl leading-tight group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>
                                    {project.badge && (
                                        <p className="mt-2 text-primary">
                                            {project.badge}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <p className="text-lg text-muted-foreground max-w-[52ch]">
                                        {project.summary}
                                    </p>
                                    <p className="mt-3 inline-flex items-center gap-2 font-semibold group-hover:text-primary transition-colors">
                                        Read the case study
                                        <ArrowRight
                                            size={18}
                                            aria-hidden="true"
                                        />
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

export default CaseStudies;
