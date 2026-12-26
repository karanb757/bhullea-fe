import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

/** Large photograph beside text. `flip` puts the photograph on the right. */
export function PhotoSplit({
  image,
  alt,
  title,
  children,
  flip = false,
}: {
  image: string;
  alt: string;
  title: React.ReactNode;
  children: React.ReactNode;
  flip?: boolean;
}) {
  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
      <div className={cn("relative aspect-[4/3] overflow-hidden rounded-sm", flip && "md:order-2")}>
        <Image src={image} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
      <Reveal>
        <h3 className="text-3xl leading-tight md:text-4xl">{title}</h3>
        <div className="mt-5 space-y-4 text-lg leading-relaxed opacity-85">{children}</div>
      </Reveal>
    </div>
  );
}
