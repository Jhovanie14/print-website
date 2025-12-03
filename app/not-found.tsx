import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary/10 via-accent/10 to-gold/10">
      <div className="text-center max-w-2xl mx-auto px-4">
        <h1 className="text-9xl font-display font-bold gradient-text mb-4">
          404
        </h1>
        <h2 className="text-4xl font-display font-bold text-primary mb-4">
          Page Not Found
        </h2>
        <p className="text-xl text-text-secondary mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex gap-4 justify-center">
          <Button href="/" variant="primary" size="lg">
            Go Home
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
}
