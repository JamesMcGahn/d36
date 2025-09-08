import Image from "next/image";

export default function Home() {
  return (
    <main className="flex justify-center p-4">
      <Image
        src="/2025_team_banner.jpg"
        alt="Hero"
        width={1920}
        height={560}
        sizes="100vw"
        className="w-full h-auto max-w-screen-xl rounded-lg"
      />
    </main>
  );
}
