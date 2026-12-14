import type { ReactNode } from "react"

import { Item, ItemDescription, ItemIcon, ItemTitle } from "../../ui/item"
import { Section } from "../../ui/section"

interface ItemProps {
  title: string
  description: string
  icon: ReactNode
}

interface ItemsProps {
  title?: string
  items?: ItemProps[] | false
  className?: string
}

export default function Items({
  title = "",
  items = false,
  className,
}: ItemsProps) {
  if (items === false || items.length === 0) return null

  return (
    <Section className={className}>
      <div className="max-w-container mx-auto flex flex-col gap-10">
        {title ? (
          <h2 className="font-heading max-w-xl text-3xl leading-tight font-semibold sm:text-4xl">
            {title}
          </h2>
        ) : null}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {items.map((item) => (
            <Item key={item.title} className="border-border/40 border-t pt-6">
              <ItemIcon className="text-brand">{item.icon}</ItemIcon>
              <ItemTitle className="font-heading text-lg font-semibold">
                {item.title}
              </ItemTitle>
              <ItemDescription>{item.description}</ItemDescription>
            </Item>
          ))}
        </div>
      </div>
    </Section>
  )
}
