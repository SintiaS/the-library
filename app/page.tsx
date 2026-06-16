export default function Home() {
  return (
    <>
    <main
      className="min-h-screen bg-cover bg-center px-12"
      style={{ backgroundImage: "url('/images/image.jpg')" }}
    >
      <h1 className=" pt-25 pl-7 text-4xl font-bold mb-8 text-black">Välkommen till {" "}
      <span className="text-blue-900 drop-shadow-md">
        The Library
      </span>
      </h1>
      <p className="pl-8 pt-5 text-2xl mb-4 text-black">
        Här kan du söka efter böcker och spara dina favoriter i din
        personliga läslista.
      </p>
      </main>
    </>
  );
}