import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/__authenticated/checkout/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/__authenticated/checkout/"!</div>
}
