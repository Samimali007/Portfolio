import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';
import Button from './Button';

const Footer = () => (
    <footer id="contact" className="relative scroll-mt-16 border-t">
        <div className="container py-20 md:py-28">
            <h2 className="font-anton text-4xl md:text-6xl max-w-[16ch] leading-tight">
                Have an app that should feel easier to use?
            </h2>
            <p className="mt-5 text-lg text-muted-foreground max-w-[52ch]">
                I&apos;m looking for a UI/UX design internship, on-site or remote.
                I&apos;m based in Bengaluru and can start immediately.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
                <Button href={`mailto:${GENERAL_INFO.email}`}>
                    {GENERAL_INFO.email}
                </Button>
                <Button href={GENERAL_INFO.resume} variant="secondary">
                    View resume
                </Button>
            </div>

            <div className="mt-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-muted-foreground">
                <ul className="flex flex-wrap gap-x-7">
                    {SOCIAL_LINKS.map((link) => (
                        <li key={link.name}>
                            <Button href={link.url} variant="link">
                                {link.name}
                            </Button>
                        </li>
                    ))}
                </ul>
                <p className="text-sm">
                    © {new Date().getFullYear()} Sami Mali. Based on a{' '}
                    <a
                        href="https://github.com/Tajmirul/portfolio-2.0"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-primary"
                    >
                        template by Tajmirul Islam
                    </a>
                    .
                </p>
            </div>
        </div>
    </footer>
);

export default Footer;
