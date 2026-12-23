import { Spinner } from "@/components/ui/Feedback";

export default function Loading() {
  return (
    <div className="container-luxe flex min-h-[70svh] items-center justify-center gap-3 text-mist">
      <Spinner label="Loading page" />
      <span className="text-eyebrow uppercase">Loading</span>
    </div>
  );
}
