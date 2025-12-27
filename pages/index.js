export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="text-center py-16 bg-gray-50">
        <h1 className="text-4xl font-bold mb-4">
          The Operating System for Essential Service Access
        </h1>
        <Image src="/handshake.jpg" alt="Handshake" width={600} height={400} className="mx-auto rounded shadow" />
      </section>

      {/* Marketplace */}
      <section className="py-12 container mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4">A Marketplace for Opportunity</h2>
        <Image src="/SME.jpg" alt="SME" width={600} height={400} className="mx-auto rounded shadow" />
      </section>

      {/* Supplier Section */}
      <section className="py-12 container mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4">Trusted Supplier Network</h2>
        <Image src="/Supplier.jpg" alt="Supplier" width={600} height={400} className="mx-auto rounded shadow" />
      </section>
    </main>
  );
}
