export const es_ES = {
  WHO_AM_I:
    "Hola. Me llamo Carlos y soy ingeniero de software full stack con más de <highlight>{{years}} años de experiencia</highlight> especializado en construir sistemas.",
  DEBEX_GROUP_EXPERIENCE: `Trabajé en la construcción y el mantenimiento de una plataforma ERP enfocada en ayudar a empresas brasileñas a llegar a más clientes.`,
  ILIA_DIGITAL_EXPERIENCE: `Estuve asignado a una empresa de activos en criptomonedas, participando en la migración de código legado y en mejoras de rendimiento.`,
  ROCKET_CHAT_EXPERIENCE: `Trabajé en la plataforma principal de Rocket.Chat, corrigiendo errores e implementando mejoras, incluidas autenticación e integración con otros sistemas usados por más de 1 millón de clientes en todo el mundo.`,
  SYSMAP_EXPERIENCE: `Actualmente trabajo en Natura&Co, donde ayudo a diseñar y configurar entornos y a mejorar el rendimiento del sistema para más de 30 millones de clientes.`,
  WISER_EXPERIENCE: `Fui una de las personas responsables de diseñar e implementar una pasarela de pagos para migrar a todos los clientes de la empresa (más de 300.000) a este nuevo sistema.`,
  THE_STEPS_IO_EXPERIENCE: `Trabajo como desarrollador full stack implementando nuevas funcionalidades y mejoras en un sistema enfocado en apoyar el proceso de constitución de empresas en Estados Unidos.`,
  TECHNOLOGIES: "Tecnologías",
  CERTIFICATIONS: "Certificaciones",
  CHALLENGES: "Desafíos",
  EXPERIENCE: "Experiencia",
  TECH_STACK: "Tech Stack",
  ADDITIONAL_TEMPORARY_EXPERIENCES: "Experiencias temporales adicionales",
  TEMP_DURATION_ONE_MONTH: "1 mes",
  TEMP_DURATION_MONTHS: "{{count}} meses",
  CERTIFICATION_EF_SET:
    "Certificación de dominio del inglés por EF Standard English Test (EF SET), diseñada para evaluar comprensión lectora y auditiva según el CEFR (Marco Común Europeo de Referencia para las Lenguas).",
  CERTIFICATION_FIAP:
    "Curso para aprender a diseñar e implementar soluciones en la nube en los proveedores más reconocidos.",
  CERTIFICATION_IGNITE:
    "Bootcamp completo desde cero hasta el despliegue de aplicaciones con tecnologías como React, Next.js, TypeScript y Docker.",
  CERTIFICATION_GO_STACK:
    "Bootcamp completo para aprender a construir aplicaciones rápidas con React, Node.js, React Native, Docker y Postgres.",
  SOFTWARE_ENGINEER: "Ingeniero de software",
  CHALLENGE_WISER: `Uno de los mayores desafíos de mi carrera fue construir una
        solución de <b>pasarela de pagos</b> responsable de gestionar todos los cobros del
        servicio principal de la empresa. Esta solución debía soportar transacciones
        de más de 200.000 clientes y escalar para atender aún más, garantizando
        la seguridad de los datos. Junto con mi equipo, decidimos implementar una arquitectura de
        microservicios con <b>diseño orientado a eventos</b> y
        <b>multi-tenancy</b> en la base
        de datos, con comunicación asíncrona mediante <b>Apache Kafka</b> y
        <b>NestJS</b> como framework principal. El proyecto fue un éxito y sigue
        impulsando los productos de`,
  CHALLENGE_DEBEX: `En Debex Group, mi equipo y yo trabajamos en la sincronización de una
        plataforma web y móvil diseñada para ayudar a empresas a ampliar su base de
        clientes. Los negocios podían lanzar cupones de descuento en un mapa dentro de un
        rango determinado, permitiendo que usuarios móviles cercanos los vieran y capturaran.
        Luego esos cupones podían validarse en tienda para fidelizar clientes. Los retos
        clave incluyeron calcular la <b>geolocalización</b> de los cupones con latitud y
        longitud, y el <b>agrupamiento de cupones</b> al alejar el zoom del mapa. La plataforma
        sigue atendiendo con éxito a más de 10.000 clientes en Brasil; todos ellos usan`,
  CHALLENGE_ROCKET_CHAT: `Rocket.Chat atiende a una amplia variedad de clientes. En mi equipo trabajé en
        mejoras de la plataforma para que el sistema pudiera escalar y soportar más de
        2 millones de usuarios, manteniendo integraciones fiables con proveedores como
        <b>Microsoft Teams</b>, <b>Google Authenticator</b> y muchos otros. Rocket.Chat es una
        plataforma de chat de código abierto impulsada por un equipo multicultural distribuido por el mundo.`,
  CHALLENGE_SYSMAP: `Uno de los retos clave que abordé en SysMap (asignado a Natura &CO)
        surgió tras un ataque de denegación de servicio que causó pérdidas de cientos de
        miles de dólares. La solución que entregué incluyó validar el ID de usuario
        y el número de teléfono con una tabla en <b>DynamoDB</b>, donde configuré un <b>GSI</b>
        con clave compuesta y un <b>TTL</b> de un día. Este proceso de validación, junto con
        comprobaciones del proveedor de SMS, aseguró que tanto el usuario como el número de destino
        estuvieran autorizados para recibir SMS. La solución está en producción,
        dando servicio a todos los clientes existentes y nuevos de Natura &CO: más de 14 millones de usuarios.`,

  SERASA_EXPERIAN_TEMP_EXPERIENCE: `Trabajé en Serasa Experian, contribuyendo al desarrollo frontend y backend de una solución a gran escala para datos de crédito y negocio.
Diseñé e implementé funcionalidades del módulo «Informes», permitiendo visualización de datos e información útil para usuarios finales.
Construí servicios backend en Python (Django) y Node.js, integrándolos con sistemas internos y flujos de procesamiento de datos.
Desarrollé funcionalidades frontend en React y TypeScript, con foco en rendimiento y experiencia de usuario.
Trabajé con PostgreSQL para modelado y optimización de datos, garantizando un manejo eficiente de grandes volúmenes.`,

  RIVIAN_AUTOMOTIVE_TEMP_EXPERIENCE: `Desarrollé y mantuve aplicaciones microfrontend con React y GraphQL, contribuyendo a una arquitectura frontend escalable y modular.
Trabajé en servicios de orden de trabajo (Work Order), construyendo y mejorando funcionalidades backend con Node.js y NestJS.
Diseñé APIs GraphQL para optimizar la obtención de datos y el rendimiento en aplicaciones frontend distribuidas.
Aproveché servicios de AWS como ECS, Lambda, S3 y SQS para soportar sistemas escalables orientados a eventos.
Colaboré con equipos multifuncionales en un entorno ágil para entregar funcionalidades de alta calidad, con foco en rendimiento y mantenibilidad.`,

  EAGLE_SCD_TEMP_EXPERIENCE: `Lideré la implementación de varios métodos de pago bancarios en productos de crédito, integrando Itaú, Caixa, Banco do Brasil y Bradesco.
Diseñé y desarrollé flujos de pago con PIX, asegurando fiabilidad, consistencia y un manejo adecuado de las transacciones entre sistemas.
Construí y mantuve servicios backend con Node.js y NestJS, enfocados en escalabilidad y arquitectura limpia.
Implementé comunicación asíncrona con RabbitMQ para el procesamiento de pagos y mayor resiliencia del sistema.
Trabajé con MongoDB y PostgreSQL para modelado y persistencia de datos, garantizando integridad en operaciones financieras.
Colaboré estrechamente con equipos de producto y negocio para entregar soluciones de pago seguras y conformes a normativa.`,
};
