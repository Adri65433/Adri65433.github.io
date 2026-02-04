function mostrarServicio(tipo) {
  const detalle = document.getElementById("detalle-servicio");

  // ===============================
  // INYECCIÓN DE RESINA
  // ===============================
  if (tipo === "resina") {
    detalle.innerHTML = `
      <h3>Inyección de Resina en Minería</h3>

      <p>
        INYECCO brinda servicios especializados de inyección de resinas técnicas
        aplicadas a operaciones mineras subterráneas y superficiales, orientadas
        a la estabilización estructural, control de filtraciones y seguridad operativa.
      </p>

      <h4>Aplicaciones principales</h4>
      <ul>
        <li>✓ Sellado de grietas y fisuras en roca y concreto</li>
        <li>✓ Cierre técnico y sellado de labores mineras</li>
        <li>✓ Impermeabilización de túneles, galerías y rampas</li>
        <li>✓ Control de filtraciones de agua subterránea</li>
        <li>✓ Consolidación del macizo rocoso</li>
        <li>✓ Estabilización de zonas fracturadas</li>
      </ul>

      <h4>Tipos de resina utilizadas</h4>
      <ul>
        <li>✓ Resinas poliuretánicas de expansión controlada</li>
        <li>✓ Resinas epóxicas de alta resistencia</li>
        <li>✓ Sistemas de inyección de alta y baja presión</li>
      </ul>

      <h4>Beneficios del servicio</h4>
      <ul>
        <li>✓ Incrementa la seguridad en labores mineras</li>
        <li>✓ Reduce filtraciones y deterioro estructural</li>
        <li>✓ Prolonga la vida útil de túneles y estructuras</li>
        <li>✓ Minimiza tiempos de paralización operativa</li>
      </ul>

      <p>
        Todos los trabajos se ejecutan cumpliendo estándares de seguridad minera
        y procedimientos técnicos certificados.
      </p>

      <div style="margin-top:40px;">
        <a href="https://wa.me/51906344477" target="_blank" class="btn">
          Solicitar evaluación técnica
        </a>
      </div>
    `;
  }

  // ===============================
  // REFUERZO CON CONCRETO
  // ===============================
  if (tipo === "concreto") {
    detalle.innerHTML = `
      <h3>Refuerzo con Concreto en Minería e Infraestructura</h3>

      <p>
        INYECCO ofrece servicios especializados de refuerzo estructural con concreto
        para proyectos mineros, viales e industriales, garantizando estabilidad,
        durabilidad y seguridad en cada intervención.
      </p>

      <h4>Servicios de refuerzo con concreto</h4>
      <ul>
        <li>✓ Concreto proyectado (shotcrete) en túneles y galerías</li>
        <li>✓ Refuerzo estructural en labores mineras subterráneas</li>
        <li>✓ Rehabilitación de losas, muros y columnas</li>
        <li>✓ Refuerzo de pistas, carreteras y plataformas</li>
        <li>✓ Estabilización de taludes y superficies</li>
        <li>✓ Reparación de concreto deteriorado o fisurado</li>
      </ul>

      <h4>Aplicaciones principales</h4>
      <ul>
        <li>✓ Túneles mineros y civiles</li>
        <li>✓ Pistas y accesos operativos</li>
        <li>✓ Plantas industriales y plataformas</li>
        <li>✓ Obras civiles y estructuras de soporte</li>
      </ul>

      <h4>Beneficios del servicio</h4>
      <ul>
        <li>✓ Incrementa la resistencia estructural</li>
        <li>✓ Mejora la seguridad operativa</li>
        <li>✓ Prolonga la vida útil de las estructuras</li>
        <li>✓ Reduce costos de mantenimiento futuro</li>
      </ul>

      <p>
        Todos los trabajos se ejecutan con personal calificado,
        materiales certificados y bajo estrictos protocolos de seguridad.
      </p>

      <div style="margin-top:40px;">
        <a href="https://wa.me/51906344477" target="_blank" class="btn">
          Solicitar evaluación técnica
        </a>
      </div>
    `;
  }

  // ===============================
  // MANTENIMIENTO TÉCNICO
  // ===============================
  if (tipo === "mantenimiento") {
    detalle.innerHTML = `
      <h3>Mantenimiento Técnico de Equipos y Sistemas de Inyección</h3>

      <p>
        INYECCO brinda servicios de mantenimiento técnico especializado
        para equipos de inyección de resina, bombas y sistemas utilizados
        en operaciones mineras e industriales.
      </p>

      <h4>Servicios de mantenimiento</h4>
      <ul>
        <li>✓ Mantenimiento preventivo de bombas de inyección</li>
        <li>✓ Mantenimiento correctivo de equipos de alta y baja presión</li>
        <li>✓ Revisión y calibración de sistemas de inyección</li>
        <li>✓ Reparación de bombas neumáticas y eléctricas</li>
        <li>✓ Cambio de sellos, mangueras y componentes</li>
        <li>✓ Diagnóstico técnico de fallas operativas</li>
      </ul>

      <h4>Aplicaciones</h4>
      <ul>
        <li>✓ Equipos de inyección de resina</li>
        <li>✓ Bombas utilizadas en túneles y galerías</li>
        <li>✓ Sistemas de impermeabilización</li>
        <li>✓ Equipos de consolidación estructural</li>
      </ul>

      <h4>Beneficios del mantenimiento</h4>
      <ul>
        <li>✓ Reduce paradas operativas</li>
        <li>✓ Aumenta la vida útil de los equipos</li>
        <li>✓ Mejora el rendimiento de inyección</li>
        <li>✓ Garantiza seguridad y eficiencia operativa</li>
      </ul>

      <p>
        Nuestros mantenimientos aseguran la continuidad operativa
        y el correcto funcionamiento de los equipos en campo.
      </p>

      <div style="margin-top:40px;">
        <a href="https://wa.me/51906344477" target="_blank" class="btn">
          Solicitar evaluación técnica
        </a>
      </div>
    `;
  }
}
