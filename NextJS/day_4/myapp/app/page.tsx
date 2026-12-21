import Link from "next/link";
export default function Home() {
  return (
    <>
          <>Home Page</>

          <Link href="/">Home</Link>
          <Link href="/about">About US</Link>
          <Link href="/contact">Contact US</Link>
          <Link href="/services">Services</Link>
    </>
  );
}

