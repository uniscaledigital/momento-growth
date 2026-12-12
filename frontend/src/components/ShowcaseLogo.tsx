import { useState } from "react";

export default function ShowcaseLogo({
  src,
  name,
  lazy,
}: {
  src?: string;
  name: string;
  lazy?: boolean;
}) {
  const [currentSrc, setCurrentSrc] = useState(src);

  if (!currentSrc) {
    return <span>{name}</span>;
  }

  return (
    <img
      src={currentSrc}
      alt={`${name} logo`}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
      onError={() => {
        setCurrentSrc(
          /\.png$/i.test(currentSrc)
            ? currentSrc.replace(/(?:-clean)?\.png$/i, ".jpg")
            : undefined,
        );
      }}
    />
  );
}
