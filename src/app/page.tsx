import H1 from "@/components/h1";
import SearchForm from "@/components/search-form";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center pt-36 px-33">
      <H1>Find Events around you</H1>

      <p className="mb-12 text-2xl lg:text-3xl opacity-75">
        Browse more than{" "}
        <span className="font-bold text-accent italic underline">
          10,000 events
        </span>{" "}
        in your city
      </p>

      <SearchForm />

      <section className="mt-4 flex gap-x-4 text-sm text-white/50">
        <p>Popular:</p>
        <div className="space-x-4 font-small">
          <Link href="/events/seattle">Seattle</Link>
          <Link href="/events/austin">Austin</Link>
        </div>
      </section>
    </main>
  );
}
