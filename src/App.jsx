import { useEffect, useRef, useState } from "react";
import "./App.css";


/* =========================================
   CONTENIDO Y CONFIGURACIÓN
========================================= */

const perfiles = [
  "Profesional independiente",
  "Emprendedor o comercio",
  "Empresa o PyME",
  "Estoy por iniciar una actividad",
  "Otra actividad",
];

const servicios = [
  {
    id: "emprendedores",
    titulo: "Inicio de actividades",
    necesidad: "Empezar a facturar",
    descripcion:
      "Orientación para comenzar tu actividad y comprender las obligaciones administrativas e impositivas que correspondan.",
    puntos: [
      "Inscripciones fiscales",
      "Orientación sobre regímenes",
      "Facturación electrónica",
      "Organización inicial",
    ],
    orientacion:
      "Podemos comenzar revisando las características de tu actividad y las inscripciones necesarias.",
    icono: "inicio",
  },
  {
    id: "impuestos",
    titulo: "Asesoramiento impositivo",
    necesidad: "Organizar mis impuestos",
    descripcion:
      "Identificación de obligaciones fiscales, preparación de declaraciones y acompañamiento en su cumplimiento.",
    puntos: [
      "Monotributo y régimen general",
      "IVA y Ganancias",
      "Ingresos Brutos",
      "Declaraciones y vencimientos",
    ],
    orientacion:
      "Una primera conversación permite conocer tu situación fiscal, tus obligaciones y los aspectos que necesitás organizar.",
    icono: "impuestos",
  },
  {
    id: "laboral",
    titulo: "Gestión laboral",
    necesidad: "Gestionar empleados",
    descripcion:
      "Acompañamiento en las tareas administrativas y obligaciones relacionadas con el personal de tu negocio.",
    puntos: [
      "Liquidación de haberes",
      "Altas y bajas",
      "Cargas sociales",
      "Documentación laboral",
    ],
    orientacion:
      "Podemos revisar las necesidades administrativas de tu equipo y definir el alcance del acompañamiento laboral.",
    icono: "laboral",
  },
  {
    id: "contabilidad",
    titulo: "Contabilidad para empresas",
    necesidad: "Llevar mi empresa",
    descripcion:
      "Organización y análisis de la información contable para acompañar la gestión y las decisiones de tu empresa.",
    puntos: [
      "Registraciones contables",
      "Estados contables",
      "Asesoramiento societario",
      "Información para la gestión",
    ],
    orientacion:
      "El punto de partida es conocer la estructura de tu empresa y sus necesidades contables, administrativas e impositivas.",
    icono: "empresa",
  },
];

const pasos = [
  {
    numero: "01",
    titulo: "Conocemos tu actividad",
    descripcion:
      "Conversamos sobre tu negocio, tu situación actual y aquello que necesitás resolver.",
    resultado: "Comprender el punto de partida",
  },
  {
    numero: "02",
    titulo: "Definimos el trabajo",
    descripcion:
      "Acordamos qué servicios necesitás, cómo vamos a trabajar y qué documentación debemos reunir.",
    resultado: "Establecer un alcance claro",
  },
  {
    numero: "03",
    titulo: "Organizamos y acompañamos",
    descripcion:
      "Trabajamos sobre las obligaciones acordadas y mantenemos una comunicación que permita darles seguimiento.",
    resultado: "Dar continuidad a la gestión",
  },
];

const preguntas = [
  {
    pregunta: "¿Puedo consultar si todavía no empecé mi actividad?",
    respuesta:
      "Sí. Una consulta inicial permite conversar sobre tu proyecto y evaluar las inscripciones y obligaciones que podrían corresponderte.",
  },
  {
    pregunta: "¿Cómo se determinan los honorarios?",
    respuesta:
      "La propuesta se define según las características de tu actividad, el volumen de trabajo y los servicios necesarios. El alcance y los honorarios se acuerdan antes de comenzar.",
  },
  {
    pregunta: "¿Puedo cambiar de contador?",
    respuesta:
      "Podemos revisar tu situación y conversar sobre la documentación necesaria para organizar la transición y dar continuidad al trabajo.",
  },
  {
    pregunta: "¿Es posible trabajar de manera remota?",
    respuesta:
      "La modalidad de trabajo puede contemplar reuniones virtuales e intercambio digital de documentación, según las necesidades del servicio.",
  },
];

const formularioInicial = {
  nombre: "",
  email: "",
  perfil: "",
  servicio: "",
  mensaje: "",
};

const endpointFormulario = (
  import.meta.env.VITE_FORM_ENDPOINT || ""
).trim();

const whatsapp = (
  import.meta.env.VITE_CONTACT_WHATSAPP || ""
).replace(/\D/g, "");

const emailContacto = (
  import.meta.env.VITE_CONTACT_EMAIL || ""
).trim();

const instagramContacto = (
  import.meta.env.VITE_CONTACT_INSTAGRAM || ""
).trim();

const whatsappConfigurado = /^\d{8,15}$/.test(whatsapp);


/* =========================================
   ICONOS PROPIOS
========================================= */

function Icono({ tipo }) {
  const paths = {
    inicio: (
      <>
        <path d="M8 4h16l8 8v28H8z" />
        <path d="M24 4v9h8" />
        <path d="M15 25h10M20 20v10" />
      </>
    ),

    impuestos: (
      <>
        <rect x="8" y="4" width="28" height="36" rx="2" />
        <path d="M14 13h16M14 19h16M14 26h6M25 26h5M14 33h6M25 33h5" />
      </>
    ),

    laboral: (
      <>
        <circle cx="18" cy="13" r="6" />
        <path d="M5 36v-5a13 13 0 0 1 26 0v5" />
        <path d="M29 8a6 6 0 0 1 0 12M35 24a10 10 0 0 1 5 9v3" />
      </>
    ),

    empresa: (
      <>
        <path d="M5 40h34M10 40V16h13v24M23 40V5h12v35" />
        <path d="M15 22h3M15 29h3M28 12h2M28 20h2M28 28h2" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[tipo]}
    </svg>
  );
}


/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

export default function App() {

  const [menuAbierto, setMenuAbierto] = useState(false);
  const [headerOculto, setHeaderOculto] = useState(false);
  const [headerSolido, setHeaderSolido] = useState(false);

  const [perfilOrientador, setPerfilOrientador] = useState("");
  const [necesidad, setNecesidad] = useState("");

  const [formulario, setFormulario] = useState(formularioInicial);
  const [enviando, setEnviando] = useState(false);
  const [estadoEnvio, setEstadoEnvio] = useState(null);

  const [mostrarWhatsapp, setMostrarWhatsapp] = useState(false);

  const headerRef = useRef(null);
  const heroRef = useRef(null);
  const menuRef = useRef(null);
  const formularioRef = useRef(null);
  const progresoRef = useRef(null);
  const orientacionRef = useRef(null);

  const servicioOrientado = servicios.find(
    (servicio) => servicio.id === necesidad
  );

  const mensajeWhatsapp = encodeURIComponent(
    "Hola, estuve viendo la demo de Margen y quisiera consultar sobre el desarrollo de una web similar."
  );

  const whatsappUrl = whatsappConfigurado
    ? `https://wa.me/${whatsapp}?text=${mensajeWhatsapp}`
    : "";


  /* =========================================
     HEADER DINÁMICO Y SCROLL
  ========================================= */

  useEffect(() => {

    let scrollAnterior = Math.max(0, window.scrollY);
    let acumulado = 0;
    let frame = null;

    function actualizar() {

      frame = null;

      const maximo = Math.max(
        0,
        document.documentElement.scrollHeight -
          window.innerHeight
      );

      const actual = Math.max(
        0,
        Math.min(window.scrollY, maximo)
      );

      const diferencia = actual - scrollAnterior;

      scrollAnterior = actual;

      setHeaderSolido(actual > 25);

      const tieneFoco =
        headerRef.current?.querySelector(":focus-visible");

      if (actual < 90 || menuAbierto || tieneFoco) {

        setHeaderOculto(false);
        acumulado = 0;

      } else {

        if (
          diferencia !== 0 &&
          Math.sign(diferencia) !== Math.sign(acumulado)
        ) {
          acumulado = 0;
        }

        acumulado += diferencia;

        if (acumulado > 25) {

          setHeaderOculto(true);
          acumulado = 0;

        } else if (acumulado < -12) {

          setHeaderOculto(false);
          acumulado = 0;

        }

      }

      const finalHero =
        heroRef.current?.getBoundingClientRect().bottom ?? 0;

      const contacto = document
        .getElementById("contacto")
        ?.getBoundingClientRect();

      setMostrarWhatsapp(
        finalHero < 0 &&
        Boolean(
          contacto &&
          contacto.top > window.innerHeight * 0.6
        )
      );

      const progreso = progresoRef.current;

      if (progreso) {

        const rect = progreso.getBoundingClientRect();

        const inicio = window.innerHeight * 0.9;
        const fin = window.innerHeight * 0.3;

        const valor = Math.max(
          0,
          Math.min(
            1,
            (inicio - rect.top) / (inicio - fin)
          )
        );

        progreso.style.setProperty(
          "--progreso",
          String(valor)
        );

      }

    }

    function solicitarActualizacion() {

      if (frame === null) {

        frame = requestAnimationFrame(actualizar);

      }

    }

    actualizar();

    window.addEventListener(
      "scroll",
      solicitarActualizacion,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      solicitarActualizacion
    );

    return () => {

      window.removeEventListener(
        "scroll",
        solicitarActualizacion
      );

      window.removeEventListener(
        "resize",
        solicitarActualizacion
      );

      if (frame !== null) {

        cancelAnimationFrame(frame);

      }

    };

  }, [menuAbierto]);


  /* =========================================
     MENÚ MÓVIL
  ========================================= */

  useEffect(() => {

    function cerrarConEscape(event) {

      if (event.key === "Escape" && menuAbierto) {

        setMenuAbierto(false);
        menuRef.current?.focus();

      }

    }

    function cerrarDesdeFuera(event) {

      if (!headerRef.current?.contains(event.target)) {

        setMenuAbierto(false);

      }

    }

    function adaptarPantalla() {

      if (window.innerWidth > 900) {

        setMenuAbierto(false);

      }

    }

    document.addEventListener("keydown", cerrarConEscape);
    document.addEventListener("pointerdown", cerrarDesdeFuera);

    window.addEventListener("resize", adaptarPantalla);

    return () => {

      document.removeEventListener(
        "keydown",
        cerrarConEscape
      );

      document.removeEventListener(
        "pointerdown",
        cerrarDesdeFuera
      );

      window.removeEventListener(
        "resize",
        adaptarPantalla
      );

    };

  }, [menuAbierto]);


  /* =========================================
     ANIMACIONES DURANTE EL SCROLL
  ========================================= */

  useEffect(() => {

    const elementos = document.querySelectorAll(".reveal");

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {

        entradas.forEach((entrada) => {

          if (entrada.isIntersecting) {

            entrada.target.classList.add("is-visible");

            observador.unobserve(entrada.target);

          }

        });

      },
      {
        threshold: 0.08,
      }
    );

    elementos.forEach((elemento) => {

      elemento.classList.add("reveal-ready");

      observador.observe(elemento);

    });

    return () => {

      observador.disconnect();

      elementos.forEach((elemento) => {

        elemento.classList.remove("reveal-ready");

      });

    };

  }, []);


  /* =========================================
     ORIENTADOR DE CONSULTAS
  ========================================= */

  function seleccionarNecesidad(id) {

    setNecesidad(id);

  }

  function iniciarConsulta(servicio, perfil = "") {

    setFormulario((actual) => ({
      ...actual,
      perfil: perfil || actual.perfil,
      servicio: servicio,
    }));

    setEstadoEnvio(null);

    const movimientoReducido = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    formularioRef.current?.scrollIntoView({
      behavior: movimientoReducido ? "auto" : "smooth",
      block: "start",
    });

  }

  function consultarDesdeOrientador() {

    if (!servicioOrientado) return;

    iniciarConsulta(
      servicioOrientado.titulo,
      perfilOrientador
    );

  }


  /* =========================================
     FORMULARIO DE CONTACTO
  ========================================= */

  function actualizarCampo(event) {

    const { name, value } = event.target;

    setFormulario((actual) => ({
      ...actual,
      [name]: value,
    }));

    setEstadoEnvio(null);

  }

  async function enviarFormulario(event) {

    event.preventDefault();

    if (enviando) return;

    if (
      !formulario.nombre.trim() ||
      !formulario.mensaje.trim()
    ) {

      setEstadoEnvio({
        tipo: "error",
        mensaje:
          "Completá el nombre y el mensaje para continuar.",
      });

      return;

    }

    if (!endpointFormulario) {

      setEstadoEnvio({
        tipo: "info",
        mensaje:
          "La demostración se completó correctamente. No se enviaron datos porque el servicio de envío no está configurado.",
      });

      return;

    }

    setEnviando(true);
    setEstadoEnvio(null);

    try {

      const respuesta = await fetch(
        endpointFormulario,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...formulario,
            _subject: "Consulta desde la demo de Margen",
          }),
        }
      );

      if (!respuesta.ok) {

        throw new Error("No se pudo enviar");

      }

      setEstadoEnvio({
        tipo: "success",
        mensaje:
          "Tu consulta de demostración fue enviada correctamente al responsable del proyecto.",
      });

      setFormulario(formularioInicial);

    } catch {

      setEstadoEnvio({
        tipo: "error",
        mensaje:
          "No pudimos enviar el mensaje. Intentá nuevamente.",
      });

    } finally {

      setEnviando(false);

    }

  }


  /* =========================================
     INTERFAZ
  ========================================= */

  return (

    <div className="site">

      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>


      {/* HEADER */}

      <header
        ref={headerRef}
        className={[
          "header",
          headerSolido ? "header-solid" : "",
          headerOculto && !menuAbierto
            ? "header-hidden"
            : "",
        ].join(" ")}
        onFocusCapture={() => setHeaderOculto(false)}
      >

        <div className="container header-inner">

          <a
            className="brand"
            href="#inicio"
            aria-label="Margen, inicio"
          >

            <span className="brand-name">
              margen<span>.</span>
            </span>

            <small>ESTUDIO CONTABLE</small>

          </a>

          <nav
            className="desktop-nav"
            aria-label="Navegación principal"
          >

            <a href="#servicios">Servicios</a>
            <a href="#metodo">Cómo trabajamos</a>
            <a href="#estudio">El estudio</a>

          </nav>

          <a className="header-cta" href="#contacto">
            Hablemos
          </a>

          <button
            ref={menuRef}
            className="menu-toggle"
            type="button"
            aria-expanded={menuAbierto}
            aria-controls="mobile-nav"
            onClick={() => {

              setMenuAbierto(!menuAbierto);
              setHeaderOculto(false);

            }}
          >

            {menuAbierto ? "Cerrar" : "Menú"}

            <span className="menu-icon" aria-hidden="true">
              <i />
              <i />
            </span>

          </button>

          <nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Navegación móvil"
            hidden={!menuAbierto}
          >

            <a
              href="#inicio"
              onClick={() => setMenuAbierto(false)}
            >
              Inicio
            </a>

            <a
              href="#servicios"
              onClick={() => setMenuAbierto(false)}
            >
              Servicios
            </a>

            <a
              href="#metodo"
              onClick={() => setMenuAbierto(false)}
            >
              Cómo trabajamos
            </a>

            <a
              href="#estudio"
              onClick={() => setMenuAbierto(false)}
            >
              El estudio
            </a>

            <a
              className="button"
              href="#contacto"
              onClick={() => setMenuAbierto(false)}
            >
              Iniciar una consulta
            </a>

          </nav>

        </div>

      </header>


      <main id="contenido">

        {/* HERO */}

        <section
          className="hero"
          id="inicio"
          ref={heroRef}
          aria-labelledby="hero-title"
        >

          <div className="hero-background" aria-hidden="true">

            <span />
            <span />
            <span />

          </div>

          <div className="container hero-layout">

            <div className="hero-copy">

              <p className="eyebrow hero-enter">

                <span className="accent-line" />

                Asesoramiento contable e impositivo

              </p>

              <h1 id="hero-title">

                <span className="title-mask">
                  <span>Contabilidad</span>
                </span>

                <span className="title-mask">
                  <span>para quienes</span>
                </span>

                <span className="title-mask title-accent">
                  <span>hacen negocios.</span>
                </span>

              </h1>

              <p className="hero-description hero-enter">

                Desde tu primera factura hasta la gestión
                de una empresa. Te acompañamos para que
                entiendas tus obligaciones y puedas
                concentrarte en tu actividad.

              </p>

              <div className="hero-links hero-enter">

                <a className="text-link" href="#servicios">
                  Conocé nuestros servicios
                </a>

              </div>

              <div className="hero-note hero-enter">

                <span />

                <p>
                  Información clara.
                  Acompañamiento profesional.
                </p>

              </div>

            </div>


            {/* ORIENTADOR INTERACTIVO */}

            <div
              className="orientador"
              aria-labelledby="orientador-title"
            >

              <div className="orientador-header">

                <span>Orientación inicial</span>

                <span className="orientador-marca">
                  m.
                </span>

              </div>

              <h2 id="orientador-title">
                ¿Qué necesitás resolver?
              </h2>

              <p className="orientador-intro">
                Encontrá un punto de partida para tu consulta.
              </p>

              <div className="orientador-campo">

                <label htmlFor="perfil-orientador">
                  ¿A qué te dedicás?
                </label>

                <select
                  id="perfil-orientador"
                  value={perfilOrientador}
                  onChange={(event) =>
                    setPerfilOrientador(event.target.value)
                  }
                >

                  <option value="">
                    Seleccioná tu actividad
                  </option>

                  {perfiles.map((perfil) => (

                    <option key={perfil} value={perfil}>
                      {perfil}
                    </option>

                  ))}

                </select>

              </div>

              <fieldset className="orientador-necesidades">

                <legend>
                  ¿En qué podemos ayudarte?
                </legend>

                <div className="necesidades-grid">

                  {servicios.map((servicio) => (

                    <button
                      key={servicio.id}
                      type="button"
                      className={`necesidad ${
                        necesidad === servicio.id
                          ? "seleccionada"
                          : ""
                      }`}
                      aria-pressed={necesidad === servicio.id}
                      onClick={() =>
                        seleccionarNecesidad(servicio.id)
                      }
                    >

                      <span
                        className="selection-mark"
                        aria-hidden="true"
                      />

                      {servicio.necesidad}

                    </button>

                  ))}

                </div>

              </fieldset>

              <div
                className="orientador-resultado"
                ref={orientacionRef}
                aria-live="polite"
                aria-atomic="true"
              >

                {servicioOrientado ? (

                  <div
                    key={servicioOrientado.id}
                    className="resultado-contenido"
                  >

                    <p className="resultado-label">
                      Área de atención sugerida
                    </p>

                    <h3>{servicioOrientado.titulo}</h3>

                    <p>{servicioOrientado.orientacion}</p>

                  </div>

                ) : (

                  <div className="resultado-contenido">

                    <p className="resultado-label">
                      Tu punto de partida
                    </p>

                    <h3>Empecemos por tu actividad.</h3>

                    <p>
                      Seleccioná lo que necesitás resolver
                      para conocer el área de atención
                      correspondiente.
                    </p>

                  </div>

                )}

              </div>

              <button
                className="button orientador-cta"
                type="button"
                disabled={!servicioOrientado}
                onClick={consultarDesdeOrientador}
              >
                Continuar con mi consulta
              </button>

              <p className="orientador-nota">
                Orientación general. No constituye
                asesoramiento fiscal personalizado.
              </p>

            </div>

          </div>

          <div className="container hero-bottom">

            <p>Contabilidad aplicada a tu actividad.</p>

            <span>Proyecto conceptual</span>

          </div>

        </section>


        {/* FRANJA DE ACTIVIDADES */}

        <div className="activity-strip">

          <div className="container activity-inner">

            <span>Profesionales independientes</span>
            <span>Emprendedores</span>
            <span>Comercios</span>
            <span>Empresas y PyMEs</span>

          </div>

        </div>


        {/* SERVICIOS */}

        <section className="services section" id="servicios">

          <div className="container">

            <div className="section-heading reveal">

              <div>

                <p className="section-label">
                  Áreas de trabajo
                </p>

                <h2>
                  Cada actividad requiere
                  una mirada diferente.
                </h2>

              </div>

              <p className="section-description">
                Desde los primeros pasos de un emprendimiento
                hasta las obligaciones de una empresa en
                funcionamiento. Conocé cómo podemos acompañarte.
              </p>

            </div>

            <div className="services-grid">

              {servicios.map((servicio) => (

                <article
                  className="service reveal"
                  key={servicio.id}
                >

                  <div className="service-icon">

                    <Icono tipo={servicio.icono} />

                  </div>

                  <h3>{servicio.titulo}</h3>

                  <p>{servicio.descripcion}</p>

                  <ul>

                    {servicio.puntos.map((punto) => (

                      <li key={punto}>{punto}</li>

                    ))}

                  </ul>

                  <button
                    className="service-link"
                    type="button"
                    onClick={() =>
                      iniciarConsulta(servicio.titulo)
                    }
                  >
                    Consultar por este servicio
                  </button>

                </article>

              ))}

            </div>

          </div>

        </section>


        {/* METODOLOGÍA */}

        <section className="method section" id="metodo">

          <div className="container">

            <div className="method-heading reveal">

              <p className="section-label">
                Cómo trabajamos
              </p>

              <h2>
                Saber qué hacemos.
                <br />
                Entender por qué.
              </h2>

              <p>
                Una relación profesional empieza con
                objetivos claros y una forma de trabajar
                que puedas comprender.
              </p>

            </div>

            <div
              ref={progresoRef}
              className="method-progress"
              aria-hidden="true"
            >

              <span />

            </div>

            <ol className="method-steps">

              {pasos.map((paso) => (

                <li
                  className="method-step reveal"
                  key={paso.numero}
                >

                  <span className="method-number">
                    {paso.numero}
                  </span>

                  <h3>{paso.titulo}</h3>

                  <p>{paso.descripcion}</p>

                  <div className="method-result">

                    <span>Objetivo</span>

                    <strong>{paso.resultado}</strong>

                  </div>

                </li>

              ))}

            </ol>

          </div>

        </section>


        {/* EL ESTUDIO */}

        <section className="studio section" id="estudio">

          <div className="container studio-layout">

            <div className="studio-identity reveal">

              <div className="studio-mark">
                m<span>.</span>
              </div>

              <p>
                Estudio contable e impositivo
              </p>

              <div className="studio-identity-bottom">

                <span>Margen.</span>

                <span>Una forma de trabajar.</span>

              </div>

            </div>

            <div className="studio-copy reveal">

              <p className="section-label">
                El estudio
              </p>

              <h2>
                La información tiene valor
                cuando te permite decidir.
              </h2>

              <p>
                En Margen proponemos un acompañamiento
                que va más allá de completar tareas
                administrativas. Buscamos que conozcas
                tu situación y entiendas qué necesita
                atención en cada momento.
              </p>

              <div className="studio-principles">

                <div>

                  <span>Claridad</span>

                  <p>
                    Explicaciones comprensibles y
                    obligaciones identificadas.
                  </p>

                </div>

                <div>

                  <span>Organización</span>

                  <p>
                    Documentación y tareas con
                    un criterio de trabajo definido.
                  </p>

                </div>

                <div>

                  <span>Continuidad</span>

                  <p>
                    Una comunicación que permita
                    dar seguimiento a tu actividad.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* PREGUNTAS FRECUENTES */}

        <section className="faq section" id="preguntas">

          <div className="container faq-layout">

            <div className="faq-intro reveal">

              <p className="section-label">
                Antes de comenzar
              </p>

              <h2>
                Algunas dudas habituales.
              </h2>

              <p className="section-description">
                Lo que necesitás saber antes de
                realizar tu primera consulta.
              </p>

            </div>

            <div className="faq-list reveal">

              {preguntas.map((item) => (

                <details
                  className="faq-item"
                  key={item.pregunta}
                  name="preguntas-margen"
                >

                  <summary>

                    {item.pregunta}

                    <span aria-hidden="true" />

                  </summary>

                  <p>{item.respuesta}</p>

                </details>

              ))}

            </div>

          </div>

        </section>


        {/* CONTACTO */}

        <section
          className="contact section"
          id="contacto"
          ref={formularioRef}
        >

          <div className="container contact-layout">

            <div className="contact-copy reveal">

              <p className="section-label">
                Primer contacto
              </p>

              <h2>
                Hablemos de
                <br />
                tu negocio.
              </h2>

              <p>
                Contanos a qué te dedicás y qué necesitás
                resolver. Es el primer paso para conocer
                tu situación y conversar sobre una
                propuesta de trabajo.
              </p>

              <div className="contact-channels">

                {(emailContacto ||
                  whatsappConfigurado ||
                  instagramContacto) && (

                  <p>También podemos conversar por</p>

                )}

                <div>

                  {emailContacto && (

                    <a href={`mailto:${emailContacto}`}>
                      Email
                    </a>

                  )}

                  {whatsappConfigurado && (

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp
                    </a>

                  )}

                  {instagramContacto && (

                    <a
                      href={instagramContacto}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Instagram
                    </a>

                  )}

                </div>

              </div>

            </div>


            <div className="contact-panel reveal">

              <div className="contact-panel-header">

                <span>Consultas y asesoramiento</span>

                <span>m.</span>

              </div>

              <h3>Contanos tu consulta.</h3>

              <div className="demo-notice">

                <strong>Proyecto conceptual</strong>

                <p>
                  Margen es un estudio ficticio.
                  Utilizá información de ejemplo.
                  No compartas datos fiscales,
                  documentación ni información confidencial.
                </p>

              </div>

              <form onSubmit={enviarFormulario}>

                <div className="form-row">

                  <div className="field">

                    <label htmlFor="nombre">
                      Nombre
                    </label>

                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      placeholder="Nombre de ejemplo"
                      value={formulario.nombre}
                      onChange={actualizarCampo}
                      maxLength={100}
                      required
                    />

                  </div>

                  <div className="field">

                    <label htmlFor="email">
                      Correo electrónico
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="demo@example.com"
                      value={formulario.email}
                      onChange={actualizarCampo}
                      maxLength={150}
                      required
                    />

                  </div>

                </div>

                <div className="field">

                  <label htmlFor="perfil">
                    Tu actividad
                  </label>

                  <select
                    id="perfil"
                    name="perfil"
                    value={formulario.perfil}
                    onChange={actualizarCampo}
                    required
                  >

                    <option value="">
                      Seleccioná tu actividad
                    </option>

                    {perfiles.map((perfil) => (

                      <option key={perfil} value={perfil}>
                        {perfil}
                      </option>

                    ))}

                  </select>

                </div>

                <div className="field">

                  <label htmlFor="servicio">
                    Servicio de interés
                  </label>

                  <select
                    id="servicio"
                    name="servicio"
                    value={formulario.servicio}
                    onChange={actualizarCampo}
                    required
                  >

                    <option value="">
                      Seleccioná un servicio
                    </option>

                    {servicios.map((servicio) => (

                      <option
                        key={servicio.id}
                        value={servicio.titulo}
                      >
                        {servicio.titulo}
                      </option>

                    ))}

                    <option value="Consulta general">
                      Consulta general
                    </option>

                  </select>

                </div>

                <div className="field">

                  <label htmlFor="mensaje">
                    Tu consulta
                  </label>

                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={4}
                    maxLength={2000}
                    placeholder="Contanos brevemente qué necesitás resolver..."
                    value={formulario.mensaje}
                    onChange={actualizarCampo}
                    required
                  />

                </div>

                <button
                  type="submit"
                  className="button submit-button"
                  disabled={enviando}
                >

                  {enviando
                    ? "Enviando..."
                    : "Enviar consulta de prueba"}

                </button>

                {estadoEnvio && (

                  <p
                    className={`form-status ${estadoEnvio.tipo}`}
                    role="status"
                  >
                    {estadoEnvio.mensaje}
                  </p>

                )}

                <p className="form-note">
                  Las consultas de prueba, cuando el envío
                  está configurado, se dirigen al responsable
                  de esta demostración.
                </p>

              </form>

            </div>

          </div>

        </section>

      </main>


      {/* FOOTER */}

      <footer className="footer">

        <div className="container">

          <div className="footer-main">

            <div className="footer-identity">

              <a
                href="#inicio"
                className="footer-logo"
              >
                margen<span>.</span>
              </a>

              <p>Estudio contable e impositivo</p>

              <small>
                Contabilidad aplicada a tu actividad.
              </small>

            </div>

            <nav
              className="footer-column"
              aria-label="Navegación del pie"
            >

              <h3>Explorá</h3>

              <a href="#servicios">Servicios</a>
              <a href="#metodo">Cómo trabajamos</a>
              <a href="#estudio">El estudio</a>
              <a href="#preguntas">Preguntas frecuentes</a>

            </nav>

            <div className="footer-column">

              <h3>Contacto</h3>

              <a href="#contacto">Formulario de consulta</a>

              {emailContacto && (

                <a href={`mailto:${emailContacto}`}>
                  Email
                </a>

              )}

              {whatsappConfigurado && (

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>

              )}

              {instagramContacto && (

                <a
                  href={instagramContacto}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>

              )}

            </div>

          </div>

          <div className="footer-bottom">

            <span>
              © {new Date().getFullYear()} Margen.
              Proyecto conceptual · Estudio ficticio.
            </span>

            <span>
              Diseño y desarrollo por SR. Digital Studio.
            </span>

            <a href="#inicio">Volver al inicio</a>

          </div>

        </div>

      </footer>


      {/* CONTACTO FLOTANTE */}

      {whatsappConfigurado && (

        <a
          className={`whatsapp-float ${
            mostrarWhatsapp ? "visible" : ""
          }`}
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar al desarrollador por WhatsApp"
          aria-hidden={!mostrarWhatsapp}
          tabIndex={mostrarWhatsapp ? 0 : -1}
        >

          <svg
  viewBox="0 0 24 24"
  fill="currentColor"
  aria-hidden="true"
  focusable="false"
>
  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.074-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.793.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.244c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.9 9.825 9.825 0 0 1 2.893 6.991c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
</svg>

        </a>

      )}

    </div>

  );

}