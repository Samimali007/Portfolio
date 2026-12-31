import { cn } from '@/lib/utils';
import { Variant } from '@/types';
import { ComponentProps } from 'react';

type Props = ComponentProps<'a'> & { variant?: Variant };

const VARIANTS: Record<Variant, string> = {
    primary:
        'h-12 px-7 bg-primary text-primary-foreground font-semibold hover:bg-foreground',
    secondary:
        'h-12 px-7 border border-foreground/40 font-semibold hover:border-primary hover:text-primary',
    link: 'min-h-11 underline underline-offset-4 decoration-foreground/40 hover:text-primary hover:decoration-primary',
};

const Button = ({ variant = 'primary', className, href, ...rest }: Props) => {
    const external = href?.startsWith('http') || href?.endsWith('.pdf');

    return (
        <a
            href={href}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            className={cn(
                'inline-flex items-center justify-center gap-2 transition-colors',
                VARIANTS[variant],
                className,
            )}
            {...rest}
        />
    );
};

export default Button;
