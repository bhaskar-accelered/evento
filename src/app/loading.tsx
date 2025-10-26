import Skeleton from "@/components/skeleton";

export default function loading() {
  return (
    <div className="animate-pulse flex flex-col items-center gap-y-4 pt-28">
      <Skeleton className="h-2 w-[550px]" />
      <Skeleton className="h-8 w-[550px]" />
      <Skeleton className="h-16 w-[550px]" />
    </div>
  );
}
