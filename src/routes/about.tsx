import { Link, createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/about")({
  component: AboutPage,
})

function AboutPage() {
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <h1 className="font-medium">About</h1>
        <p>This is a test route for TanStack Router.</p>
        <Link to="/" className="underline underline-offset-4">
          Back home
        </Link>
      </div>
    </div>
  )
}
