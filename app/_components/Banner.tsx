import Button from '@/components/Button';
import { GENERAL_INFO, HIGHLIGHTS } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';

const PHONE =
    'w-full rounded-[13%/6%] border-[6px] border-[#0c0c0c] bg-[#0c0c0c] shadow-2xl shadow-black/60 outline outline-1 outline-white/20';

const Banner = () => (
    <section className="relative">
        <div className="container min-h-[min(calc(100svh-4rem),800px)] py-14 grid items-center content-center lg:grid-cols-[1fr_440px] gap-x-12 gap-y-14">
            <div className="max-w-[640px]">
                <h1 className="font-anton leading-[1.02] text-7xl sm:text-8xl lg:text-9xl">
                    <span className="text-primary">UI/UX</span>
                    <br /> DESIGNER
                </h1>
                <p className="mt-7 text-xl leading-relaxed text-muted-foreground max-w-[46ch]">
                    Hi, I&apos;m{' '}
                    <strong className="font-medium text-foreground">
                        Sami Mali
                    </strong>
                    . I turn product problems into clear flows and Figma
                    prototypes. I also code, so I design screens that are
                    practical to build.
                </p>
                <div className="mt-9 flex flex-wrap gap-4">
                    <Button href="#work">See my work</Button>
                    <Button href={GENERAL_INFO.resume} variant="secondary">
                        View resume
                    </Button>
                </div>

                <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-6">
                    {HIGHLIGHTS.map((item) => (
                        <div key={item.label} className="flex flex-col-reverse">
                            <dt className="mt-1 text-muted-foreground">
                                {item.label}
                            </dt>
                            <dd className="font-anton text-4xl text-primary">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>

            <Link
                href="/projects/atria-student-app"
                className="group relative mx-auto block w-full max-w-[400px] pb-8 lg:max-w-none"
            >
                <div className="flex items-start justify-center gap-5">
                    <div className="w-[46%] -rotate-3">
                        <Image
                            src="/work/hero-home.webp"
                            width={640}
                            height={1391}
                            alt="Atria Student App home screen with deadlines and quick tools"
                            sizes="210px"
                            priority
                            className={PHONE}
                        />
                    </div>
                    <div className="mt-14 w-[46%] rotate-3">
                        <Image
                            src="/work/hero-calendar.webp"
                            width={640}
                            height={1391}
                            alt="Atria Student App calendar screen with today's classes"
                            sizes="210px"
                            priority
                            className={PHONE}
                        />
                    </div>
                </div>
                <p className="mt-8 text-center text-muted-foreground group-hover:text-primary transition-colors">
                    Atria Student App, 1st place at the UI/UX Expo
                </p>
            </Link>
        </div>
    </section>
);

export default Banner;
