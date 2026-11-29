import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const FAQS = [
    {
        question: 'How do I find a property on Doorly?',
        answer: 'Search by city, then filter by price, property type, and whether you want to buy or rent. Every listing shows photos of each room, the exterior, and a floor plan where available.',
    },
    {
        question: 'Can I both buy and rent homes here?',
        answer: 'Yes. Listings are marked either For Sale or For Rent, and you can switch between the two in your search.',
    },
    {
        question: 'Who manages the listings?',
        answer: 'Each listing is managed by an approved agent linked to the property. You can contact them directly to ask questions or arrange a visit.',
    },
    {
        question: 'How do I list my property?',
        answer: 'Sign up, add your property details, and connect with an agent who will create and manage the listing. You can track its status from your dashboard.',
    },
    {
        question: 'What is a featured listing?',
        answer: 'Featured listings appear at the top of the homepage and search results for a set period (for example 7, 14, or 30 days), giving the property more visibility.',
    },
    {
        question: 'Can I remove a listing from featured early?',
        answer: 'Yes. You can remove a listing from featured at any time. The listing itself stays active, and you can feature it again later.',
    },
    {
        question: 'What happens when a property is sold or rented?',
        answer: 'The agent marks the listing as sold or rented. It then stops appearing in active search results, but stays in your records.',
    },
    {
        question: 'Is it free to browse properties?',
        answer: 'Yes, browsing and searching are free. Any fees for listing or featuring a property are shown before you confirm.',
    },
];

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
