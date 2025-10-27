import "server-only";

import { prisma } from "./db";
import { notFound } from "next/navigation";
import { unstable_cache } from "next/cache";
import { capitalizeFirstLetter } from "./utils";

export const getEvents = unstable_cache(async (city: string, page = 1) => {
  // Fetching events from bytegrad api using fetch API
  // const response = await fetch(
  //   `https://bytegrad.com/course-assets/projects/evento/api/events?city=${city}`,
  //   {
  //     next: { revalidate: 300 },
  //   }
  // );
  // const events: EventoEvent[] = await response.json();

  // Fetching events from prisma database
  const events = await prisma.eventoEvent.findMany({
    where: {
      city: city === "all" ? undefined : capitalizeFirstLetter(city),
    },
    orderBy: {
      date: "asc",
    },
    take: 6,
    skip: (page - 1) * 6,
  });
  let totalEventCount;
  if (city == "all") {
    totalEventCount = await prisma.eventoEvent.count();
  } else {
    totalEventCount = await prisma.eventoEvent.count({
      where: {
        city: capitalizeFirstLetter(city),
      },
    });
  }

  return { events, totalEventCount };
});

export const getEvent = unstable_cache(async (slug: string) => {
  // Fetching single event from bytegrad api using fetch API
  // const response = await fetch(
  //   `https://bytegrad.com/course-assets/projects/evento/api/events/${slug}`
  // );
  // const event: EventoEvent = await response.json();

  // Fetching single event from prisma database
  const event = await prisma.eventoEvent.findUnique({
    where: { slug: slug },
  });

  if (!event) {
    return notFound();
  }
  return event;
});
