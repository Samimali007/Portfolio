import Reveal from '@/components/Reveal';
import SectionTitle from '@/components/SectionTitle';
import { PROCESS } from '@/lib/data';

const Process = () => (
    <section
        id="process"
        className="relative scroll-mt-16 bg-background-light py-20 md:py-28"
    >
        <div className="container">
            <SectionTitle title="How I work" />
            <Reveal>
                <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    {PROCESS.map((step, index) => (
                        <li key={step.title} className="border-t-2 pt-5 border-primary">
                            <span className="text-muted-foreground">
                                {index + 1}
                            </span>
                            <h3 className="mt-2 text-xl font-semibold">
                                {step.title}
                            </h3>
                            <p className="mt-2 leading-relaxed text-muted-foreground">
                                {step.text}
                            </p>
                        </li>
                    ))}
                </ol>
            </Reveal>
        </div>
    </section>
);

export default Process;
