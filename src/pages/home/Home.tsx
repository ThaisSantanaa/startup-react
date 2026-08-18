import heroImage from "../../assets/images/hero.jpg";

export default function Home() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-extrabold leading-tight text-blue-600 sm:text-5xl">
            Inovando o Futuro Digital
          </h1>
          <p className="mt-6 text-base leading-relaxed text-slate-500">
            Construímos soluções tecnológicas inteligentes que aceleram a
            transformação da sua empresa. Precisão enterprise com a
            agilidade de uma startup moderna.
          </p>
          <button
            type="button"
            className="mt-8 rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            Saiba Mais
          </button>
        </div>

        <div>
          <img
            src={heroImage}
            alt="Ilustração de uma cidade tecnológica futurista conectada por redes digitais"
            className="w-full rounded-2xl border border-slate-200 object-cover shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
