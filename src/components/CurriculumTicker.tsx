import { useTranslation } from 'react-i18next';

interface Props {
    translationKey?: string;
    dotColor?: string;
    glowColor?: string;
    borderColor?: string;
}

export default function CurriculumTicker({
    translationKey = 'curriculumTicker',
    dotColor = 'bg-violet-400/50',
    glowColor = 'via-violet-500/20',
    borderColor = 'border-violet-500/20',
}: Props) {
    const { t } = useTranslation();
    const items = t(`${translationKey}.items`, { returnObjects: true }) as string[];
    const track = [...items, ...items];

    return (
        <div className={`relative overflow-hidden border-y ${borderColor} bg-gradient-to-r from-violet-950/25 via-background to-violet-950/25`}>
            {/* Glow ambiant centré */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className={`h-px w-3/4 bg-gradient-to-r from-transparent ${glowColor} to-transparent blur-sm`} />
            </div>

            {/* Edge fades */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

            <div className="flex w-max animate-ticker items-center py-4">
                {track.map((item, i) => (
                    <span key={i} className="flex shrink-0 items-center">
                        <span className="whitespace-nowrap px-6 font-body text-sm font-medium text-foreground/80">
                            {item}
                        </span>
                        <span aria-hidden="true" className={`h-1 w-1 shrink-0 rounded-full ${dotColor}`} />
                    </span>
                ))}
            </div>
        </div>
    );
}
