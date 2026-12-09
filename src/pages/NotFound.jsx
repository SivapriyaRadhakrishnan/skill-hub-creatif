import PageTransition from '../components/PageTransition'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <PageTransition title="Page not found">
      <section className="flex min-h-[80svh] items-center pt-32 pb-24">
        <div className="container-x text-center">
          <p className="text-8xl font-extrabold tracking-tighter text-brand sm:text-9xl">404</p>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">This page doesn’t exist.</h1>
          <p className="mx-auto mt-4 max-w-md text-muted">
            The page you’re looking for may have moved. Try one of our courses instead.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button to="/" variant="outline">
              Back to Home
            </Button>
            <Button to="/courses" arrow>
              Explore Courses
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
