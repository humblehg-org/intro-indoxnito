import Image from "next/image";

export function Logo() {
  return (
    <Image
      className="logo-img"
      src="/logo.png"
      alt="Indoxnito"
      width={640}
      height={112}
      sizes="160px"
      loading="eager"
    />
  );
}
