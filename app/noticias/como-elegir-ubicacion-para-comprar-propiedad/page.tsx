
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = {
  title:
    "Cómo elegir la ubicación ideal para comprar una propiedad | Mediterranée",
  description:
    "Conocé qué factores analizar antes de elegir dónde comprar una propiedad: servicios, conectividad, entorno y potencial de valorización en Uruguay.",
};

export default function ElegirUbicacionPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-[#F3EEE6] text-[#20232A]">
        <article className="mx-auto max-w-4xl px-6 pb-20 pt-20 md:px-10 md:pt-28">
          <Link
            href="/noticias"
            className="text-sm text-[#1300FF] transition hover:opacity-70"
          >
            ← Volver a noticias
          </Link>

          <header className="mt-12 border-b border-[#DEDAD1] pb-10">
            <p className="text-xs uppercase tracking-[0.22em] text-[#1300FF]">
              Guía para compradores · Artículo 11
            </p>

            <h1 className="mt-6 text-3xl font-light leading-tight md:text-5xl">
              ¿Cómo elegir la ubicación ideal para comprar una propiedad?
            </h1>

            <div className="mt-7 h-1 w-20 rounded-full bg-[#1300FF]" />

            <p className="mt-7 text-lg leading-8 text-[#4E535B]">
              Comprar una propiedad no significa solamente encontrar una
              casa o un apartamento que nos guste. También implica elegir
              el lugar donde vamos a desarrollar nuestra vida cotidiana
              o realizar una inversión. Conocer el entorno, los servicios
              y las características del barrio puede marcar una gran
              diferencia al momento de decidir.
            </p>
          </header>

          <div className="space-y-10 pt-10 text-base leading-8 text-[#4E535B]">
            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                1. Conocer el entorno y el barrio
              </h2>
              <p>
                Antes de decidirte por una propiedad, recorré la zona
                y observá cómo es el entorno. No es lo mismo vivir en
                una calle tranquila que en una avenida con mucho
                movimiento.
              </p>
              <p className="mt-4">
                Prestá atención al tipo de construcciones, el estado
                de las calles, los espacios públicos y el movimiento
                general del barrio.
              </p>
              <p className="mt-4">
                Un buen consejo es visitar la zona en distintos
                momentos del día para conocer mejor su dinámica.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                2. Cercanía a servicios y comercios
              </h2>
              <p>
                La comodidad cotidiana depende, en gran medida,
                de los servicios que tenés cerca. Contar con comercios
                y servicios a una distancia conveniente puede facilitar
                mucho la rutina.
              </p>
              <p className="mt-4">
                Algunos aspectos para evaluar son:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>Supermercados y comercios.</li>
                <li>Centros educativos.</li>
                <li>Centros de salud y farmacias.</li>
                <li>Espacios verdes y lugares recreativos.</li>
                <li>Servicios que utilizás habitualmente.</li>
              </ul>
              <p className="mt-4">
                Pensá cuáles son los servicios que realmente necesitás
                y qué tan importante es tenerlos cerca.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                3. Accesibilidad y conectividad
              </h2>
              <p>
                La ubicación influye directamente en los tiempos
                de traslado. Por eso, es importante analizar las
                conexiones con las principales avenidas, rutas
                y medios de transporte.
              </p>
              <p className="mt-4">
                Si necesitás trasladarte diariamente hacia tu trabajo,
                estudiar o realizar otras actividades, evaluá los
                recorridos habituales y las distancias reales.
              </p>
              <p className="mt-4">
                En Ciudad de la Costa y Montevideo, la conectividad
                puede variar considerablemente de una zona a otra.
                Conocer los accesos antes de comprar puede ayudarte
                a evitar inconvenientes en el futuro.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                4. Seguridad y características de la zona
              </h2>
              <p>
                La tranquilidad es otro factor importante al elegir
                dónde vivir. Es conveniente observar la iluminación
                de las calles, el movimiento del entorno y el estado
                de los espacios públicos.
              </p>
              <p className="mt-4">
                También podés conversar con vecinos para conocer
                sus experiencias y obtener una perspectiva más
                cercana de la zona.
              </p>
              <p className="mt-4">
                Recorrer el barrio personalmente siempre aporta
                información que no se obtiene solamente mirando
                fotografías o publicaciones.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                5. Potencial de crecimiento y valorización
              </h2>
              <p>
                Si estás pensando en comprar como inversión,
                la ubicación adquiere todavía más importancia.
              </p>
              <p className="mt-4">
                Algunas zonas pueden presentar oportunidades
                de crecimiento debido a nuevas construcciones,
                mejoras en infraestructura, desarrollo comercial
                o mayor demanda inmobiliaria.
              </p>
              <p className="mt-4">
                Analizar estos factores puede ayudarte a tomar
                una decisión más informada y considerar el
                potencial de valorización de la propiedad.
              </p>
              <p className="mt-4">
                De todos modos, el crecimiento de una zona
                no garantiza que el inmueble aumente su valor.
                Cada propiedad debe evaluarse de acuerdo con
                sus características y el mercado.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                6. Pensar en tus necesidades a largo plazo
              </h2>
              <p>
                Una propiedad no debería adaptarse solamente
                a tu situación actual, sino también a tus proyectos
                futuros.
              </p>
              <p className="mt-4">
                Antes de elegir, preguntate:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>¿La ubicación se adapta a mi rutina?</li>
                <li>¿Es una zona adecuada para mi estilo de vida?</li>
                <li>¿Tengo los servicios que necesito cerca?</li>
                <li>¿Me resultaría cómoda dentro de algunos años?</li>
                <li>¿Podría ser atractiva para futuros compradores o inquilinos?</li>
              </ul>
              <p className="mt-4">
                Estas preguntas pueden ayudarte a identificar
                qué aspectos son realmente prioritarios y
                comparar distintas alternativas.
              </p>
            </section>

            <section className="rounded-3xl border border-[#DEDAD1] bg-[#FAF8F3] p-7 md:p-10">
              <h2 className="text-2xl font-medium text-[#20232A]">
                La ubicación también es parte de una buena inversión
              </h2>
              <p className="mt-5">
                Una casa puede modificarse, renovarse y adaptarse
                a diferentes necesidades. Sin embargo, su ubicación
                es un factor que no se puede cambiar.
              </p>
              <p className="mt-5">
                Por eso, dedicar tiempo a conocer el barrio y
                analizar sus características es tan importante
                como revisar el estado de la propiedad.
              </p>
              <p className="mt-5 font-medium text-[#20232A]">
                Elegir bien dónde comprar es también elegir
                cómo queremos vivir y qué esperamos de nuestra
                inversión a futuro.
              </p>
            </section>

            <section className="border-t border-[#DEDAD1] pt-8">
              <h2 className="text-2xl font-medium text-[#20232A]">
                ¿Estás buscando tu próxima propiedad?
              </h2>
              <p className="mt-4">
                En Mediterranée Servicios Inmobiliarios te
                acompañamos durante el proceso de búsqueda
                y compra, brindándote asesoramiento para encontrar
                una propiedad que se adapte a tus necesidades,
                expectativas y estilo de vida.
              </p>
              <Link
                href="/"
                className="mt-7 inline-flex items-center gap-3 border-b-2 border-[#1300FF] pb-2 text-sm font-semibold text-[#1300FF] transition hover:opacity-70"
              >
                Conocé Mediterranée
                <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>

          <div className="mt-16 border-t border-[#DEDAD1] pt-8">
            <Link
              href="/noticias"
              className="text-sm font-semibold text-[#1300FF] transition hover:opacity-70"
            >
              ← Volver a todas las noticias
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
