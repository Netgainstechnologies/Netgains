interface ResponsiveArticleDiagramProps {
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  desktopWidth: number;
  desktopHeight: number;
  mobileWidth: number;
  mobileHeight: number;
  lead?: boolean;
}

export function ResponsiveArticleDiagram({
  desktopSrc,
  mobileSrc,
  alt,
  desktopWidth,
  desktopHeight,
  mobileWidth,
  mobileHeight,
  lead = false,
}: ResponsiveArticleDiagramProps) {
  return (
    <picture className="my-8 block">
      <source
        media="(max-width: 550px)"
        srcSet={mobileSrc}
        width={mobileWidth}
        height={mobileHeight}
      />
      <img
        src={desktopSrc}
        alt={alt}
        width={desktopWidth}
        height={desktopHeight}
        loading={lead ? "eager" : "lazy"}
        className="h-auto w-full rounded-xl border border-gray-200 bg-white shadow-sm"
      />
    </picture>
  );
}

export const articleLinkClass =
  "font-medium text-[#0061bb] underline decoration-1 underline-offset-2 hover:text-blue-800";

export const articleTableClass =
  "my-7 w-full border-collapse overflow-hidden text-left text-sm sm:text-base [&_th]:border [&_th]:border-gray-200 [&_th]:bg-gray-50 [&_th]:p-3 [&_th]:font-semibold [&_td]:border [&_td]:border-gray-200 [&_td]:p-3 [&_td]:align-top";
