import Image from "next/image";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="py-20 px-8 max-md:px-4 min-h-[60vh] flex items-center justify-center">
      <div className="text-center max-w-small mx-auto">
        <Image
          src="/images/404-icon.svg"
          alt="Page not found"
          width={120}
          height={120}
          className="mx-auto mb-8"
        />
        <h1 className="mb-4">Page Not Found</h1>
        <p className="text-dark/70 text-lg mb-8">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been
          moved. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button href="/">Back to Home</Button>
          <Button href="/contact" className="bg-white text-dark border border-borders hover:bg-secondary-light">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
