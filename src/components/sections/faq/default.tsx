import type { ReactNode } from "react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion"
import { Section } from "../../ui/section"

interface FAQItemProps {
  question: string
  answer: ReactNode
  value?: string
}

interface FAQProps {
  title?: string
  items?: FAQItemProps[] | false
  className?: string
}

export default function FAQ({
  title = "",
  items = false,
  className,
}: FAQProps) {
  if (items === false || items.length === 0) return null

  return (
    <Section className={className}>
      <div className="max-w-container mx-auto flex max-w-2xl flex-col gap-8">
        {title ? (
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
        ) : null}
        <Accordion type="single" collapsible className="w-full">
          {items.map((item, index) => (
            <AccordionItem
              key={item.value ?? item.question}
              value={item.value || `item-${index + 1}`}
            >
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  )
}
