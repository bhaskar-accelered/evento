import EventsList from "@/components/events-list";
import H1 from "@/components/h1";
import { Suspense } from "react";
import Loading from "./loading";
import { Metadata } from "next";
import { capitalizeFirstLetter } from "@/libs/utils";

type EventsPageProps = {
  params: { city: string };
};

export function generateMetadata({ params }: EventsPageProps): Metadata {
  const city = params.city;
  return {
    title: `Events in ${
      city === "all" ? "all cities" : capitalizeFirstLetter(city)
    }`,
  } as Metadata;
}

export default async function EventsPage({ params }: EventsPageProps) {
  const city = params.city;

  return (
    <main className="flex flex-col items-center py-24 px-[20px] min-h-[110vh]">
      <H1 className="mb-14 lg:mb-28">
        {city === "all" && "All Events"}
        {city !== "all" && `Events in ${capitalizeFirstLetter(city)}`}
      </H1>
      <Suspense fallback={<Loading />}>
        <EventsList city={city} />
      </Suspense>
    </main>
  );
}
