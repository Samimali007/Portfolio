import Button from '@/components/Button';

export default function NotFound() {
    return (
        <div className="container relative py-32">
            <h1 className="font-anton text-6xl">Page not found</h1>
            <p className="mt-4 mb-8 text-lg text-muted-foreground">
                This page may have moved. My case studies are on the home page.
            </p>
            <Button href="/#work">See my work</Button>
        </div>
    );
}
