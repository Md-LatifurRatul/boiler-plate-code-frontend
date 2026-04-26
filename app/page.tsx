import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 items-center">
      <Section className="w-full">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Frontend Next Boilerplate
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg text-balance">
            Next.js 16 · TypeScript · Tailwind v4 · shadcn/ui · Zustand · Zod
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg">Get Started</Button>
            <Button size="lg" variant="outline">
              Documentation
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
