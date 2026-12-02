import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="This page has gone astray." lede="Even the best-routed shipments take a wrong turn. Let's get you back on track." />
      <section className="section section--flush-top">
        <div className="container">
          <Link href="/" className="btn btn--accent">
            Back to home
          </Link>
        </div>
      </section>
    </>
  );
}
