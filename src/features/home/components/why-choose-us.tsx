import { Badge } from '@/components/ui/badge';
import { FEATURES } from '../constants/why-choose-us-features';

const WhyChooseUs = () => {
    return (
        <section className="px-4 md:px-9 mt-12">
            <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
                <div className="space-y-4">
                    <Badge
                        variant="outline"
                        className="rounded-full p-3 text-xs font-normal uppercase tracking-wide"
                    >
                        Buy. Rent. List.
                    </Badge>

                    <h2 className="text-4xl font-semibold leading-tight md:max-w-xs">
                        Home Search, Made Simple
                    </h2>

                    <p className="text-muted-foreground leading-relaxed md:max-w-xs">
                        Find, compare, and secure your next home with trusted
                        agents and real property details, all in one place.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    {FEATURES.map(({ description, icon: Icon, title }) => (
                        <div
                            key={title}
                            className="rounded-2xl bg-muted/50 p-6 space-y-8"
                        >
                            <Icon className="size-7" strokeWidth={1.5} />
                            <div className="space-y-1.5">
                                <h3 className="font-medium">{title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
