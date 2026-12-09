
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = {
  title:
    "Administrar una propiedad en alquiler: tranquilidad para el propietario | Mediterranée",
  description:
    "Conocé por qué una buena administración inmobiliaria puede facilitar el alquiler de tu propiedad y brindar mayor tranquilidad al propietario.",
};

export default function AdministrarPropiedadPage() {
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
              Guía para propietarios · Artículo 09
            </p>

            <h1 className="mt-6 text-3xl font-light leading-tight md:text-5xl">
              Administrar una propiedad en alquiler:
              <span className="font-medium text-[#1300FF]">
                {" "}tranquilidad para el propietario.
              </span>
            </h1>

            <div className="mt-7 h-1 w-20 rounded-full bg-[#1300FF]" />

            <p className="mt-7 text-lg leading-8 text-[#4E535B]">
              Alquilar una propiedad es mucho más que encontrar un inquilino.
              También implica realizar un seguimiento, atender situaciones
              cotidianas y cuidar un patrimonio. Una buena administración
              puede marcar la diferencia.
            </p>
          </header>

          <div className="space-y-10 pt-10 text-base leading-8 text-[#4E535B]">

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                ¿Qué significa administrar una propiedad en alquiler?
              </h2>

              <p>
                La administración inmobiliaria comprende distintas tareas
                relacionadas con la gestión de una propiedad alquilada.
                No se trata solamente de cobrar un alquiler, sino de
                acompañar el desarrollo de la relación entre propietario
                e inquilino y realizar un seguimiento durante la vigencia
                del contrato.
              </p>

              <p className="mt-4">
                Contar con una inmobiliaria que coordine estas gestiones
                permite al propietario disponer de un interlocutor
                profesional y evitar tener que resolver personalmente
                cada situación.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                1. Seguimiento de los pagos del alquiler
              </h2>

              <p>
                Uno de los aspectos importantes de la administración
                es el control de los pagos y el seguimiento de las
                obligaciones económicas acordadas en el contrato.
              </p>

              <p className="mt-4">
                Llevar un registro ordenado, verificar los vencimientos
                y mantener una comunicación clara ante cualquier
                situación ayuda a prevenir inconvenientes y brinda
                mayor organización al propietario.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                2. Control y seguimiento del contrato
              </h2>

              <p>
                Un contrato de alquiler establece derechos, obligaciones,
                plazos y condiciones que ambas partes deben respetar.
                Por eso, es importante realizar un seguimiento de sus
                fechas y de los compromisos asumidos.
              </p>

              <p className="mt-4">
                Los vencimientos, las actualizaciones previstas y las
                condiciones de renovación son aspectos que conviene
                tener presentes para anticiparse y actuar con tiempo.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                3. Comunicación con los inquilinos
              </h2>

              <p>
                Una comunicación fluida es fundamental para que el
                alquiler se desarrolle de manera ordenada.
              </p>

              <p className="mt-4">
                Contar con un canal de comunicación claro permite
                recibir consultas, transmitir información y coordinar
                las situaciones que puedan surgir durante el contrato.
              </p>

              <p className="mt-4">
                Una buena gestión busca mantener una relación respetuosa
                y equilibrada, atendiendo tanto los intereses del
                propietario como las obligaciones del inquilino.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                4. Mantenimiento y cuidado de la propiedad
              </h2>

              <p>
                Una propiedad es un patrimonio que merece atención.
                Durante un alquiler pueden surgir desperfectos,
                necesidades de mantenimiento o situaciones que
                requieran coordinación.
              </p>

              <p className="mt-4">
                Realizar un seguimiento de estos temas, comunicar
                oportunamente los inconvenientes y coordinar las
                intervenciones necesarias contribuye a conservar
                el inmueble en buenas condiciones.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-medium text-[#20232A]">
                5. ¿Por qué confiar la administración a una inmobiliaria?
              </h2>

              <p>
                Para muchos propietarios, administrar un alquiler
                puede representar una dedicación de tiempo y atención
                que no siempre pueden asumir.
              </p>

              <p className="mt-4">
                Delegar la gestión en una inmobiliaria permite contar
                con acompañamiento profesional, una comunicación
                organizada y un seguimiento de los distintos aspectos
                del arrendamiento, de acuerdo con los servicios
                contratados.
              </p>

              <p className="mt-4">
                Además, contar con un intermediario facilita la
                comunicación entre las partes y ayuda a abordar
                las situaciones cotidianas con mayor orden.
              </p>
            </section>

            <section className="rounded-3xl border border-[#DEDAD1] bg-[#FAF8F3] p-7 md:p-10">
              <h2 className="text-2xl font-medium text-[#20232A]">
                Tu propiedad merece una buena administración
              </h2>

              <p className="mt-5">
                Cada inmueble representa una inversión y una parte
                importante del patrimonio de su propietario.
                Por eso, una gestión responsable, organizada y
                profesional puede aportar tranquilidad durante
                todo el período de alquiler.
              </p>

              <p className="mt-5">
                En Mediterranée Servicios Inmobiliarios creemos
                que el acompañamiento no termina cuando se concreta
                un alquiler. La atención, el asesoramiento y el
                seguimiento también forman parte de un buen servicio.
              </p>

              <p className="mt-5 font-medium text-[#20232A]">
                Porque administrar una propiedad también significa
                cuidar la confianza de quien nos la entrega.
              </p>
            </section>

            <section className="border-t border-[#DEDAD1] pt-8">
              <h2 className="text-2xl font-medium text-[#20232A]">
                ¿Estás buscando quién administre tu propiedad?
              </h2>

              <p className="mt-4">
                En Mediterranée podemos asesorarte sobre la gestión
                de tu inmueble y acompañarte para que puedas alquilar
                con mayor tranquilidad.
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
