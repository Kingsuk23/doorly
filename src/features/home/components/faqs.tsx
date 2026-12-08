import Link from 'next/link';

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FAQS } from '../constants/faqs';

const Faqs = () => {
    return (
        <section className="px-4 md:px-9 mt-12">
            <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-32">
                <div className="flex flex-col justify-between items-start">
                    <div className="space-y-4">
                        <Badge
                            variant="outline"
                            className="rounded-full p-3 text-xs font-normal uppercase tracking-wide"
                        >
                            FQAs
                        </Badge>

                        <h2 className="text-4xl font-semibold leading-tight md:max-w-xs">
                            Questions? We have answers
                        </h2>
                    </div>
                    <div className="md:flex flex-col gap-2 hidden">
                        <h6 className="text-base font-semibold">
                            Still have a question?
                        </h6>
                        <p className="text-sm">
                            Don&apos;t worry. we are free for consultation.Just
                            click on button below.
                        </p>
                        <Button
                            render={<Link href="/contact" />}
                            nativeButton={false}
                            className="w-fit h-10"
                        >
                            Contact us
                        </Button>
                    </div>
                </div>
                <Accordion className="flex w-full flex-col gap-3">
                    {FAQS.map((faq, i) => (
                        <AccordionItem
                            key={faq.question}
                            value={`faq-${i}`}
                            className="rounded-md border! bg-background px-5 shadow-xs transition-colors has-aria-expanded:bg-muted/50"
                        >
                            <AccordionTrigger>{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-muted-foreground leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
};

export default Faqs;
