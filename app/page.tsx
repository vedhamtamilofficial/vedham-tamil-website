import { getVedas } from "@/services/veda.service";

export default async function Home() {
  const vedas = await getVedas();

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-2">
          Vedham Tamil
        </h1>

        <p className="text-gray-600 mb-8">
          Explore the eternal wisdom of the Vedas.
        </p>

        <div className="grid gap-4">

          {vedas.map((veda) => (
            <div
              key={veda.id}
              className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition"
            >
              <h2 className="text-2xl font-semibold">
                {veda.names.en}
              </h2>

              <p className="text-gray-500 mt-1">
                {veda.names.ta}
              </p>

              <p className="mt-2 text-gray-700">
                {veda.names.sa}
              </p>
            </div>
          ))}

        </div>

      </div>
    </main>
  );
}