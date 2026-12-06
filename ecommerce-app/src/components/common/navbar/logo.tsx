import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="FreshCart home" className="shrink-0">
      <Image
        src="/images/freshcart-logo.svg"
        alt="FreshCart"
        width={160}
        height={31}
        priority
        className="h-7 w-auto sm:h-[31px]"
      />
    </Link>
  );
}
