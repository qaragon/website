type AccordionProps = {
  children: React.ReactNode
  title: string
  id: string
  active?: boolean
}

export default function Accordion({ children, title, id, active }: AccordionProps) {
  return (
    <details id={id} open={active} className="border-t border-rule py-4">
      <summary className="cursor-pointer font-semibold">{title}</summary>
      <p className="text-muted mt-3">{children}</p>
    </details>
  )
}
