import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";

export default function NotFound() {
  return (
    <section className="bg-paper pt-28 pb-20 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
        <h1 className="text-h1-inner font-medium text-ink max-w-2xl">
          Page not found.
        </h1>
        <p className="mt-4 max-w-lg text-body text-ink-2">
          The page you requested does not exist or has moved. You can return to the studio overview or send an enquiry directly.
        </p>
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Button href="/">Back to Home</Button>
          <TextLink href="/contact">Contact the studio</TextLink>
        </div>
      </div>
    </section>
  );
}
