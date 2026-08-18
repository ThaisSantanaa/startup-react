import teamImage from "../../assets/images/sobre.png";

export default function About() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-extrabold leading-tight text-blue-600 sm:text-5xl">
            Nossa Missão
          </h1>
          <p className="mt-6 text-base leading-relaxed text-slate-500">
            Transformar o cenário empresarial através da tecnologia. Na
            TechNexus, acreditamos que a inovação não é apenas um
            diferencial, mas a espinha dorsal do progresso sustentável.
            Desenvolvemos soluções robustas, escaláveis e intuitivas que
            capacitam as organizações a atingirem seu potencial máximo na
            era digital.
          </p>
        </div>

        <div>
          <img
            src={teamImage}
            alt="Equipe da Tech Nexus reunida analisando dados em um monitor durante uma reunião"
            className="w-full rounded-2xl border border-slate-200 object-cover shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
