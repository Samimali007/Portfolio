import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import { CASE_STUDIES } from '@/lib/data';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
    CASE_STUDIES.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
    params,
}: Props): Promise<Metadata> => {
    const { slug } = await params;
    const project = CASE_STUDIES.find((item) => item.slug === slug);
    if (!project) return {};

    return {
        title: `${project.title} case study`,
        description: project.summary,
        alternates: { canonical: `/projects/${slug}` },
        openGraph: {
            title: `${project.title} case study by Sami Mali`,
            description: project.summary,
            images: [project.cover.src],
        },
    };
};

const Page = async ({ params }: Props) => {
    const { slug } = await params;
    const index = CASE_STUDIES.findIndex((item) => item.slug === slug);
    if (index === -1) notFound();

    const project = CASE_STUDIES[index];
    const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

    return (
        <article className="relative">
            <div className="container pt-8 pb-14 md:pb-20">
                <Link
                    href="/#work"
                    className="inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                    <ArrowLeft size={18} aria-hidden="true" />
                    All work
                </Link>

                <h1 className="mt-8 font-anton text-5xl sm:text-7xl md:text-8xl leading-tight">
                    {project.title}
                </h1>
                <p className="mt-4 text-2xl md:text-3xl leading-snug max-w-[34ch]">
                    {project.tagline}
                </p>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground max-w-[58ch]">
                    {project.summary}
                </p>
                {project.badge && (
                    <p className="mt-4 text-lg text-primary">{project.badge}</p>
                )}
                <div className="mt-8 flex flex-wrap gap-4">
                    {project.behance && (
                        <Button href={project.behance}>View on Behance</Button>
                    )}
                    {project.figma && (
                        <Button href={project.figma} variant="secondary">
                            Open in Figma
                        </Button>
                    )}
                </div>
            </div>

            <div style={{ backgroundColor: project.accent }}>
                <Image
                    src={project.cover.src}
                    width={project.cover.width}
                    height={project.cover.height}
                    alt={project.cover.text}
                    sizes="(min-width: 1148px) 1148px, 100vw"
                    priority
                    className="mx-auto w-full max-w-[1148px]"
                />
            </div>

            <div className="container">
                <dl className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b py-10">
                    {project.facts.map((fact) => (
                        <div key={fact.label}>
                            <dt className="text-muted-foreground">
                                {fact.label}
                            </dt>
                            <dd className="mt-1 text-lg font-medium">
                                {fact.value}
                            </dd>
                        </div>
                    ))}
                </dl>

                <Reveal className="grid md:grid-cols-2 gap-x-16 gap-y-8 py-16 md:py-24">
                    <div>
                        <h2 className="font-anton text-3xl md:text-5xl leading-tight">
                            The problem
                        </h2>
                        <p className="mt-5 text-xl leading-relaxed max-w-[48ch]">
                            {project.problem}
                        </p>
                    </div>
                    <div>
                        <h3 className="text-muted-foreground">
                            Questions the design had to answer
                        </h3>
                        <ul className="mt-3">
                            {project.questions.map((question) => (
                                <li
                                    key={question}
                                    className="border-b py-4 text-xl"
                                >
                                    {question}
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>

                <Reveal className="pb-16 md:pb-24">
                    <h2 className="font-anton text-3xl md:text-5xl leading-tight">
                        Key decisions
                    </h2>
                    <ul className="mt-8 grid sm:grid-cols-2 gap-px bg-border border">
                        {project.decisions.map((decision) => (
                            <li
                                key={decision.title}
                                className="bg-background p-7 md:p-9"
                            >
                                <h3 className="text-xl font-semibold">
                                    {decision.title}
                                </h3>
                                <p className="mt-2 leading-relaxed text-muted-foreground max-w-[46ch]">
                                    {decision.text}
                                </p>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                <h2 className="font-anton text-3xl md:text-5xl leading-tight">
                    The design
                </h2>
                <p className="mt-3 text-muted-foreground md:hidden">
                    Swipe sideways to see each board, or tap it to open the full
                    image.
                </p>
                <div className="mt-10 space-y-16 md:space-y-24 pb-20 md:pb-28">
                    {project.boards.map((board) => (
                        <figure key={board.src}>
                            <figcaption className="mb-5 grid md:grid-cols-[1fr_1fr] gap-x-10 gap-y-1">
                                <h3 className="text-2xl font-semibold">
                                    {board.title}
                                </h3>
                                <p className="text-lg text-muted-foreground max-w-[52ch]">
                                    {board.text}
                                </p>
                            </figcaption>
                            <div className="max-md:-mx-4 max-md:overflow-x-auto">
                                <a
                                    href={board.src}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block max-md:w-[760px]"
                                >
                                    <Image
                                        src={board.src}
                                        width={board.width}
                                        height={board.height}
                                        alt={`${project.title}, ${board.title.toLowerCase()}. ${board.text}`}
                                        sizes="(min-width: 1148px) 1116px, (min-width: 768px) 100vw, 760px"
                                        className="w-full"
                                    />
                                </a>
                            </div>
                        </figure>
                    ))}
                </div>
            </div>

            <Link
                href={`/projects/${next.slug}`}
                className="group block bg-background-light py-14 md:py-20"
            >
                <div className="container">
                    <p className="text-muted-foreground">Next case study</p>
                    <p className="mt-2 flex items-center justify-between gap-6 font-anton text-4xl md:text-6xl leading-tight group-hover:text-primary transition-colors">
                        {next.title}
                        <ArrowRight
                            className="size-10 shrink-0"
                            aria-hidden="true"
                        />
                    </p>
                </div>
            </Link>
        </article>
    );
};

export default Page;
