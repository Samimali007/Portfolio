import Reveal from '@/components/Reveal';
import SectionTitle from '@/components/SectionTitle';
import { BACKGROUND, SKILLS } from '@/lib/data';

const AboutMe = () => (
    <section id="about" className="relative scroll-mt-16 py-20 md:py-28">
        <div className="container">
            <SectionTitle title="About me" />

            <Reveal className="grid lg:grid-cols-2 gap-x-16 gap-y-12">
                <div className="space-y-5 text-lg leading-relaxed text-muted-foreground max-w-[58ch]">
                    <p className="text-2xl leading-snug text-foreground">
                        I&apos;m a UI/UX designer in Bengaluru, studying
                        Information Science at Atria Institute of Technology.
                    </p>
                    <p>
                        I design mobile and web products in Figma, from the
                        first user flow to finished screens, including the
                        empty, error and status states people meet along the
                        way.
                    </p>
                    <p>
                        I have also worked as a software engineer intern and I
                        build in React. That helps me plan for real technical
                        limits and hand over designs developers can use.
                    </p>
                </div>

                <dl className="space-y-8">
                    {Object.entries(SKILLS).map(([group, items]) => (
                        <div key={group}>
                            <dt className="font-semibold">{group}</dt>
                            <dd className="mt-3">
                                <ul className="flex flex-wrap gap-2">
                                    {items.map((item) => (
                                        <li
                                            key={item}
                                            className="border px-3 py-1.5 text-muted-foreground"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </dd>
                        </div>
                    ))}
                </dl>
            </Reveal>

            <Reveal className="mt-20">
                <ul className="border-t">
                    {BACKGROUND.map((item) => (
                        <li
                            key={item.title}
                            className="grid md:grid-cols-[180px_1fr_1fr] gap-x-10 gap-y-3 border-b py-8"
                        >
                            <p className="text-primary">{item.type}</p>
                            <div>
                                <h3 className="text-xl font-semibold">
                                    {item.title}
                                </h3>
                                <p className="mt-1 text-muted-foreground">
                                    {item.place}
                                </p>
                                {item.date && (
                                    <p className="text-muted-foreground">
                                        {item.date}
                                    </p>
                                )}
                            </div>
                            <p className="leading-relaxed text-muted-foreground max-w-[52ch]">
                                {item.text}
                            </p>
                        </li>
                    ))}
                </ul>
            </Reveal>
        </div>
    </section>
);

export default AboutMe;
