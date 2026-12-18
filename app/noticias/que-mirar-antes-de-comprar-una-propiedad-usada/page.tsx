
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = {
  title:
    "Qué mirar antes de comprar una propiedad usada en Uruguay | Mediterranée",
  description:
    "Conocé qué revisar en techos, humedades, instalaciones y estado general antes de comprar una casa o apartamento usado en Uruguay.",
};

export default function ComprarPropiedadUsadaPage() {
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
              Guía para compradores · Artículo 10
            </p>

            <h1 className="mt-6 text-3xl font-light leading-tight md:text-5xl">
              ¿Qué mirar antes de comprar una propiedad usada en Uruguay?
            </h1>

            <div className="mt-7 h-1 w-20 rounded-full bg-[#1300FF]" />

            <p className="mt-7 text-lg leading-8 text-[#4E535B]">
              Una propiedad puede enamorarnos por su ubicación, sus ambientes
              o su jardín. Sin embargo, antes de tomar una decisión, es
              importante mirar más allá de su apariencia y conocer su estado
              de conservación. Revisar algunos detalles puede ayudar a
              anticipar reparaciones, organizar el presupuesto y comprar
              con mayor tranquilidad.
            </p>
          </header>

          <div className="space-y-10 pt-10 text-base leading-8 text-[#4E535B]">
            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                1. Humedades y filtraciones
              </h2>
              <p>
                La humedad es uno de los aspectos que conviene observar con
                especial atención durante una visita. No siempre se presenta
                de manera evidente y, en algunos casos, puede estar
                relacionada con filtraciones, problemas de impermeabilización
                o instalaciones sanitarias.
              </p>
              <p className="mt-4">
                Revisá paredes, techos, esquinas, zócalos y sectores próximos
                a baños y cocinas. También prestá atención a manchas,
                pintura descascarada, olor a humedad o señales de reparaciones
                recientes.
              </p>
              <p className="mt-4">
                Si encontrás indicios de humedad, es recomendable consultar
                su origen y solicitar una evaluación técnica antes de
                comprometerte con la compra.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                2. Techos, azoteas e impermeabilización
              </h2>
              <p>
                El estado de los techos es fundamental para la conservación
                de una vivienda. Una filtración puede generar daños que
                inicialmente no se perciben y que, con el tiempo, requieren
                reparaciones importantes.
              </p>
              <p className="mt-4">
                Consultá cuándo se realizó el último mantenimiento, si se
                hicieron trabajos de impermeabilización y si existieron
                problemas de filtraciones.
              </p>
              <p className="mt-4">
                En casas con azotea o terrazas, también conviene observar
                los desagües y el estado general de las superficies.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                3. Instalaciones eléctricas y sanitarias
              </h2>
              <p>
                Las instalaciones son una parte esencial de cualquier
                propiedad, aunque no siempre resulten visibles durante
                una visita.
              </p>
              <p className="mt-4">
                En la instalación eléctrica, es conveniente consultar
                sobre su antigüedad, el estado del tablero y si se
                realizaron actualizaciones.
              </p>
              <p className="mt-4">
                En cuanto a la sanitaria, prestá atención a la presión
                del agua, el funcionamiento de las canillas, los desagües
                y posibles pérdidas.
              </p>
              <p className="mt-4">
                Cuando existan dudas sobre la seguridad o el estado de
                estas instalaciones, lo adecuado es solicitar una
                revisión de un profesional habilitado.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                4. Aberturas, pisos y terminaciones
              </h2>
              <p>
                Los detalles de terminación también pueden dar información
                sobre el mantenimiento que recibió la propiedad.
              </p>
              <p className="mt-4">
                Probá abrir y cerrar puertas y ventanas, observá el estado
                de las persianas y revisá si existen desniveles, piezas
                flojas o deterioros visibles en los pisos.
              </p>
              <p className="mt-4">
                Aunque algunos detalles pueden ser simplemente estéticos,
                otros pueden indicar la necesidad de reparaciones o
                mantenimiento.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                5. Reformas y mantenimiento anterior
              </h2>
              <p>
                Una propiedad usada puede haber recibido distintas
                modificaciones a lo largo de los años. Conocer qué
                trabajos se realizaron ayuda a comprender mejor
                su estado actual.
              </p>
              <p className="mt-4">
                Consultá si se renovaron baños, cocina, instalaciones,
                techos o aberturas. También es útil conocer cuándo
                se realizaron esas mejoras y si existe documentación
                disponible.
              </p>
              <p className="mt-4">
                Es importante tener presente que una reforma reciente
                no garantiza por sí sola que todos los elementos
                de la propiedad se encuentren en buenas condiciones.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                6. El terreno y el entorno
              </h2>
              <p>
                En una casa, además de revisar la construcción, conviene
                prestar atención al terreno y sus características.
                La pendiente, el drenaje y el comportamiento del entorno
                frente a lluvias intensas son aspectos que pueden
                influir en el mantenimiento de la vivienda.
              </p>
              <p className="mt-4">
                En Ciudad de la Costa, por ejemplo, puede ser especialmente
                útil consultar sobre las características del terreno,
                los desagües y los antecedentes de acumulación de agua
                en la zona.
              </p>
              <p className="mt-4">
                También es recomendable recorrer los alrededores y
                conocer los servicios, accesos y características
                del barrio.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                7. ¿Cuándo conviene solicitar una inspección profesional?
              </h2>
              <p>
                Una visita permite conocer la propiedad y detectar
                señales visibles, pero no sustituye una evaluación
                técnica.
              </p>
              <p className="mt-4">
                Si observás fisuras importantes, humedad persistente,
                deformaciones, problemas en instalaciones o dudas
                sobre la estructura, puede ser conveniente consultar
                a un arquitecto, ingeniero o técnico especializado.
              </p>
              <p className="mt-4">
                Una evaluación profesional puede ayudar a identificar
                posibles intervenciones y estimar mejor las necesidades
                de mantenimiento.
              </p>
            </section>

            <section className="rounded-3xl border border-[#DEDAD1] bg-[#FAF8F3] p-7 md:p-10">
              <h2 className="text-2xl font-medium text-[#20232A]">
                Una buena compra comienza con una buena observación
              </h2>
              <p className="mt-5">
                Comprar una propiedad usada puede ser una excelente
                oportunidad. Muchas viviendas tienen características,
                ubicaciones y espacios que las convierten en opciones
                muy atractivas.
              </p>
              <p className="mt-5">
                La clave está en conocer no solamente lo que nos gusta,
                sino también el estado real del inmueble y las
                inversiones que podrían ser necesarias.
              </p>
              <p className="mt-5 font-medium text-[#20232A]">
                Informarse, preguntar y revisar cada detalle permite
                tomar decisiones con mayor seguridad.
              </p>
            </section>

            <section className="border-t border-[#DEDAD1] pt-8">
              <h2 className="text-2xl font-medium text-[#20232A]">
                ¿Estás buscando tu próxima propiedad?
              </h2>
              <p className="mt-4">
                En Mediterranée Servicios Inmobiliarios te acompañamos
                durante el proceso de búsqueda y compra, brindándote
                información y asesoramiento para que puedas encontrar
                una propiedad que se adapte a tus necesidades.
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
