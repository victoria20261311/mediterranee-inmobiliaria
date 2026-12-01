
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Antes de alquilar tu propiedad: 7 aspectos importantes | Mediterranée",
  description:
    "Conocé qué tener en cuenta antes de alquilar tu propiedad: precio, estado del inmueble, documentación, garantías y asesoramiento inmobiliario.",
};

export default function AntesDeAlquilarPage() {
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

          <header className="mt-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#1300FF]">
              Guía para propietarios · Artículo 08
            </p>

            <h1 className="mt-5 text-3xl font-medium leading-tight md:text-5xl">
              Antes de alquilar tu propiedad: 7 aspectos que deberías tener en
              cuenta
            </h1>

            <p className="mt-6 text-lg leading-8 text-[#4E535B]">
              Alquilar una propiedad es una decisión importante. Una buena
              preparación antes de publicarla puede ayudarte a encontrar al
              inquilino adecuado, evitar inconvenientes y comenzar el alquiler
              con mayor tranquilidad.
            </p>
          </header>

          <div className="mt-10 overflow-hidden rounded-3xl bg-[#E8E0D2]">
            <img
              src="/noticias/1.png"
              alt="Consejos para preparar una propiedad antes de alquilarla"
              className="h-[260px] w-full object-cover md:h-[420px]"
            />
          </div>

          <div className="mt-12 space-y-12">
            <section>
              <h2 className="text-2xl font-medium">
                1. Establecer un precio de alquiler adecuado
              </h2>
              <p className="mt-4 leading-8 text-[#4E535B]">
                Definir el precio es uno de los primeros pasos. Un valor
                demasiado alto puede hacer que la propiedad permanezca más
                tiempo sin alquilar, mientras que un precio por debajo del
                mercado puede significar una oportunidad económica perdida.
              </p>
              <p className="mt-3 leading-8 text-[#4E535B]">
                Para establecerlo, conviene comparar propiedades similares
                teniendo en cuenta la ubicación, los metros cuadrados, la
                distribución, el estado de conservación, los servicios y las
                comodidades que ofrece.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium">
                2. Revisar el estado general del inmueble
              </h2>
              <p className="mt-4 leading-8 text-[#4E535B]">
                Antes de recibir consultas o coordinar visitas, es conveniente
                revisar que la propiedad se encuentre en buenas condiciones.
                Prestar atención a los detalles puede evitar problemas una vez
                iniciado el alquiler.
              </p>
              <p className="mt-3 leading-8 text-[#4E535B]">
                Algunos puntos importantes son las instalaciones eléctricas y
                sanitarias, griferías, desagües, puertas, ventanas, cerraduras,
                humedad, filtraciones y funcionamiento de los equipos que
                quedan en la propiedad.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium">
                3. Cuidar la presentación de la propiedad
              </h2>
              <p className="mt-4 leading-8 text-[#4E535B]">
                La primera impresión influye mucho cuando una persona está
                buscando dónde vivir o instalar su actividad. Una propiedad
                limpia, ordenada, ventilada y bien iluminada permite apreciar
                mejor sus espacios y características.
              </p>
              <p className="mt-3 leading-8 text-[#4E535B]">
                No siempre son necesarias grandes reformas. A veces, pequeñas
                mejoras, una limpieza profunda o resolver detalles pendientes
                pueden marcar una diferencia importante al momento de mostrar
                el inmueble.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium">
                4. Preparar la documentación y la información necesaria
              </h2>
              <p className="mt-4 leading-8 text-[#4E535B]">
                Tener organizada la información de la propiedad facilita la
                publicación y permite responder con claridad las consultas de
                las personas interesadas.
              </p>
              <p className="mt-3 leading-8 text-[#4E535B]">
                Conviene contar con los datos del inmueble, información sobre
                gastos comunes si corresponde, servicios, tributos y cualquier
                condición particular que sea importante comunicar desde el
                comienzo. También es recomendable tener disponible la
                documentación que pueda solicitarse para formalizar el
                arrendamiento.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium">
                5. Definir las condiciones del alquiler
              </h2>
              <p className="mt-4 leading-8 text-[#4E535B]">
                Antes de publicar, es importante tener claras las condiciones
                que se ofrecerán. Esto ayuda a evitar malentendidos y permite
                que las personas interesadas evalúen si la propuesta se adapta
                a sus necesidades.
              </p>
              <p className="mt-3 leading-8 text-[#4E535B]">
                Entre los aspectos a definir se encuentran el precio, los
                ajustes previstos, el plazo del contrato, las garantías
                aceptadas, los gastos que correspondan y las condiciones de
                uso de la propiedad.
              </p>
              <p className="mt-3 leading-8 text-[#4E535B]">
                Es recomendable dejar las condiciones claramente establecidas
                en el contrato y consultar los aspectos legales cuando sea
                necesario.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium">
                6. Evaluar cuidadosamente a los futuros inquilinos
              </h2>
              <p className="mt-4 leading-8 text-[#4E535B]">
                Encontrar una persona interesada es solo una parte del proceso.
                También es importante evaluar la información presentada,
                verificar que la garantía ofrecida se ajuste a las condiciones
                del alquiler y considerar que exista claridad respecto a los
                compromisos asumidos.
              </p>
              <p className="mt-3 leading-8 text-[#4E535B]">
                Llevar adelante una selección ordenada, con criterios claros y
                la documentación correspondiente, ayuda a que ambas partes
                puedan avanzar con mayor seguridad.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium">
                7. Contar con asesoramiento inmobiliario
              </h2>
              <p className="mt-4 leading-8 text-[#4E535B]">
                Alquilar una propiedad implica mucho más que publicarla y
                coordinar visitas. Definir el precio, preparar el inmueble,
                responder consultas, organizar las visitas y acompañar el
                proceso requiere tiempo y atención.
              </p>
              <p className="mt-3 leading-8 text-[#4E535B]">
                Contar con asesoramiento inmobiliario puede facilitar cada
                etapa, ayudar a presentar mejor la propiedad y acompañar al
                propietario durante el proceso de alquiler.
              </p>
            </section>
          </div>

          <section className="mt-14 rounded-3xl border border-[#DEDAD1] bg-[#FAF8F3] p-7 md:p-10">
            <h2 className="text-2xl font-medium">
              Alquilar bien comienza con una buena preparación
            </h2>

            <p className="mt-5 leading-8 text-[#4E535B]">
              Preparar una propiedad antes de ponerla en alquiler permite
              anticiparse a posibles inconvenientes, presentar una propuesta
              más clara y generar confianza desde el primer contacto.
            </p>

            <p className="mt-4 leading-8 text-[#4E535B]">
              En Mediterranée acompañamos a propietarios en el proceso de
              alquiler, desde la valoración y publicación del inmueble hasta
              la coordinación de visitas y el asesoramiento durante la
              operación.
            </p>

            <p className="mt-4 leading-8 text-[#4E535B]">
              Si estás pensando en alquilar tu propiedad, podemos ayudarte a
              dar el primer paso.
            </p>

            <a
              href="https://wa.me/59894239220"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 border-b-2 border-[#1300FF] pb-2 text-sm font-semibold text-[#1300FF] transition hover:opacity-70"
            >
              Consultanos por tu propiedad →
            </a>

            <p className="mt-8 text-sm font-semibold text-[#3F5870]">
              Mediterranée Servicios Inmobiliarios
            </p>
            <p className="mt-1 text-sm text-[#4E535B]">
              Shangrilá · Ciudad de la Costa · Montevideo
            </p>
            <p className="mt-2 text-sm text-[#4E535B]">
              Venta · Alquiler · Administración · Tasaciones
            </p>
          </section>

          <section className="mt-10 border-t border-[#DEDAD1] pt-7">
            <p className="text-xs uppercase tracking-[0.15em] text-[#4E535B]">
              Información de referencia
            </p>
            <p className="mt-3 text-sm leading-7 text-[#4E535B]">
              Este artículo es de carácter informativo. Las condiciones de
              cada arrendamiento deben analizarse de acuerdo con las
              características particulares del inmueble y la normativa
              aplicable. Para formalizar un contrato, se recomienda contar
              con el asesoramiento profesional correspondiente.
            </p>
          </section>

          <div className="mt-12">
            <Link
              href="/noticias"
              className="inline-flex items-center gap-3 border-b-2 border-[#1300FF] pb-2 text-sm font-semibold text-[#1300FF]"
            >
              Volver a todas las noticias →
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
