import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  layout = "stacked",
}: {
  className?: string;
  layout?: "stacked" | "horizontal";
}) {
  if (layout === "horizontal") {
    return (
      <span
        role="img"
        aria-label="OntoConsens logo"
        className={cn("inline-flex shrink-0 items-center gap-2", className)}
      >
        <img
          src={`${import.meta.env.BASE_URL}logo-symbol.png`}
          alt=""
          width={131}
          height={128}
          className="h-8 sm:h-9 w-auto object-contain"
        />
        <img
          src={`${import.meta.env.BASE_URL}logo-text.png`}
          alt=""
          width={466}
          height={64}
          className="h-4 sm:h-5 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}logo.png`}
      alt="OntoConsens logo"
      width={512}
      height={480}
      className={cn("shrink-0 object-contain", className)}
    />
  );
}
