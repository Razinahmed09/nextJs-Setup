import Image from "next/image";

export default function Home() {
  return (
    <div className="container">
      <h1>Welcome to My App</h1>
      <Image
        src="/img/Adobe Express - file.jpg"
        alt="My Image"
        width={500}
        height={300}
      />
      <p>This is a sample application using Next.js.</p>
    </div>
  );
}
