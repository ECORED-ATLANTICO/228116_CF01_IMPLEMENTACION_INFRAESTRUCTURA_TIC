<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Mantenimiento

    img(data-aos="fade-up", src="@/assets/curso/tema3/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 El mantenimiento de la infraestructura tecnológica comprende un conjunto de actividades técnicas orientadas a verificar, conservar y restablecer las condiciones de funcionamiento de los equipos y dispositivos. Estas actividades permiten identificar y prevenir fallas, realizar ajustes, calibraciones y reemplazar componentes, con el propósito de optimizar su rendimiento, prolongar su vida útil y garantizar su confiabilidad operativo. 

    .row.justify-content-center.align-items-center.mb-4
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/2.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p En el ámbito de la gestión de servicios de tecnologías de la información (TI), ITIL (#[em Information Technology Infrastructure Library], en español, Biblioteca de Infraestructura de Tecnologías de la Información) establece un marco de buenas prácticas que facilita la integración de las actividades de mantenimiento con los procesos de gestión y operación de los servicios tecnológicos. Su aplicación permite planificar, ejecutar y controlar las intervenciones sobre la infraestructura tecnológica, con el propósito de reducir los riesgos de fallas, minimizar las interrupciones del servicio, optimizar el desempeño de los recursos y favorecer la disponibilidad, confiabilidad y continuidad operativa de las organizaciones.
        .bg-img-azul.p-4.py-3.rounded-4
          p.mb-0 De manera complementaria, COBIT (Control Objectives for Information and Related Technologies, en español, Objetivos de Control para la Información y las Tecnologías Relacionadas) es un marco de referencia para el gobierno y la gestión de las tecnologías de la información (TI), que proporciona lineamientos para planificar, administrar y controlar los cambios asociados a la infraestructura tecnológica y los centros de datos. Según ISACA (2012), la gestión de cambios comprende el establecimiento de procedimientos, el análisis de impactos, la priorización y autorización de intervenciones, la atención de situaciones de emergencia, el seguimiento y la documentación de las actividades realizadas. 
        
    p.mb-0 A continuación, se darán los detalles de los tipos de mantenimiento y como a través de los protocolos y buenas prácticas se prolonga el tiempo de vida de la infraestructura tecnológica y se reducen al mínimo los incidentes por fallas, daños y/o averías en el sistema. 

    separador
    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.1 Tipos

    .bloque-texto-g.bloque-texto-g--inverso.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/3.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La gestión del mantenimiento de la infraestructura tecnológica requiere establecer estrategias de intervención acordes con las características de los equipos, sus condiciones de funcionamiento, su nivel de criticidad y las necesidades operativas de la organización. Estas intervenciones pueden realizarse de manera programada, en respuesta a una falla o mediante el seguimiento de variables que permitan anticipar posibles anomalías. De acuerdo con su propósito, oportunidad y metodología de ejecución, el mantenimiento se clasifica en diferentes tipos, cuya aplicación contribuye a optimizar el rendimiento de los recursos tecnológicos, reducir los riesgos operativos y garantizar la continuidad de los servicios de TI.

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/7.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        TabsA
          .tarjeta.bg-secundario-s5.p-4(titulo="Preventivo ")
            p.mb-0 Se realiza con periodicidad de acuerdo con el protocolo establecido de mantenimiento y permite garantizar el funcionamiento de los dispositivos tecnológicos y prolongar su tiempo de vida útil dentro del sistema. 
          .tarjeta.bg-secundario-s5.p-4(titulo="Correctivo")
            p.mb-0 Se realiza una vez se presenta una novedad o incidencia con el dispositivo, generalmente se presentan fallas en ellos y se requiere de intervención para su reparación. Como una buena práctica se deben establecer contingencias que permitan cubrir la necesidad prevista con un dispositivo puntual y resolver la situación parcialmente mientras se encuentra la falla y se repara el equipo principal. 
          .tarjeta.bg-secundario-s5.p-4(titulo="Predictivo")
            p.mb-0 Durante el mantenimiento preventivo o correctivo se pueden encontrar novedades en el funcionamiento de un sistema que pueden generar fallas a futuro; visualizarlas y repararlas en el momento permiten que el dispositivo reduzca el riesgo a una falla y permite prolongar el tiempo de uso del dispositivo en el sistema. Algunos ejemplos que se pueden citar son: lubricación de componentes, cambio en engranajes, ventiladores, extractores, entre otros. 

    .row.justify-content-center
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 Prestar atención al proceso de gestión de operaciones que nos permite realizar monitoreo, control y mantenimiento a los servicios TI, garantiza que la plataforma tecnológica estará disponible y sus dispositivos bajo seguimiento para evitar la presencia de incidencias que afecten la normalidad en el funcionamiento de los recursos del sistema. 

    separador
    #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.2 Protocolo de mantenimiento

    .bg-secundario.mb-5.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Para estructurar el protocolo de mantenimiento al centro de datos se debe conocer la normativa vigente a la hora de diseñar uno, disponibilidad de equipos y tipos de servicios que brinda, así se podrán generar esquemas de trabajo organizado en los cuales las interrupciones en la prestación del servicio asociados al centro de datos no afecten a los usuarios finales. De acuerdo con lo anterior, se debe tener presente el servicio y sus características, también los tiempos de respuesta a la hora de atender cada requerimiento; así se podrá estructurar un protocolo que responda a las necesidades organizacionales y que responda a los requerimientos propios de cada empresa. 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema3/5.png', alt='')

    .row.justify-content-center.align-items-center.mb-5
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/6.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        LineaTiempoD.color-acento-contenido
          div(numero="A" titulo="Planificación")
            p.mb-0 Identificar los equipos, establecer las actividades, definir los recursos y programar los tiempos de intervención.
          div(numero="B" titulo="Evaluación y diagnóstico")
            p.mb-0 Verificar el estado de funcionamiento de los equipos e identificar fallas, anomalías o necesidades de mantenimiento.
          div(numero="C" titulo="Preparación")
            p.mb-0 Disponer de las herramientas, materiales, repuestos y elementos de protección necesarios, así como realizar los respaldos de información pertinentes.
          div(numero="D" titulo="Ejecución")
            p.mb-0 Realizar las actividades de mantenimiento conforme a los procedimientos técnicos, las especificaciones del fabricante y las medidas de seguridad.
          div(numero="E" titulo="Verificación y pruebas")
            p.mb-0 Comprobar el funcionamiento de los equipos y validar las condiciones operativas después de la intervención.
          div(numero="F" titulo="Registro y documentación")
            p.mb-0 Documentar las actividades realizadas, los hallazgos, los componentes reemplazados, los responsables y los resultados obtenidos.
          div(numero="G" titulo="Seguimiento y control")
            p.mb-0 Evaluar la efectividad del mantenimiento, identificar oportunidades de mejora y establecer acciones para futuras intervenciones.

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Servicios y características 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        p La prestación de servicios de tecnologías de la información (TI) requiere establecer procedimientos que permitan atender oportunamente las solicitudes, los incidentes y las necesidades de mantenimiento asociados a la infraestructura tecnológica. Para ello, las organizaciones disponen de herramientas de gestión que facilitan el registro, la clasificación, la asignación y el seguimiento de los requerimientos, de acuerdo con su impacto en las operaciones y los niveles de servicio establecidos. 
        .bg-img-primario.p-4.py-3.rounded-4.mb-4.mb-lg-0
          p.mb-0 Uno de los mecanismos utilizados para gestionar estas solicitudes es el sistema de gestión de tickets (registros de incidentes o solicitudes de servicio), mediante el cual los usuarios reportan fallas, solicitan asistencia técnica o generan requerimientos de mantenimiento. Una vez registrada la solicitud, el personal responsable realiza su clasificación y asignación al técnico correspondiente, teniendo en cuenta la prioridad, la disponibilidad de los recursos y los tiempos de atención establecidos. 
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema3/7.png", alt="")
    
    SlyderF(columnas="col-lg-6 col-xl-4 mb-5")
      .tarjeta.p-4.pt-5.bg-secundario-s5
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-125(src='@/assets/curso/tema3/8.png' alt='')
        h5.mb-2.text-center Registro de la solicitud 
        p.mb-0.text-center Reportar la falla, incidente o requerimiento mediante el sistema de gestión de tickets, suministrando información sobre el equipo o servicio afectado. 
      .tarjeta.p-4.pt-5.bg-secundario-s5
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-125(src='@/assets/curso/tema3/9.png' alt='')
        h5.mb-2.text-center Recepción y clasificación 
        p.mb-0.text-center Recibir la solicitud, verificar la información suministrada e identificar el tipo de incidente o requerimiento tecnológico. 
      .tarjeta.p-4.pt-5.bg-secundario-s5
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-125(src='@/assets/curso/tema3/10.png' alt='')
        h5.mb-2.text-center Priorización del servicio 
        p.mb-0.text-center Determinar el nivel de atención de acuerdo con la criticidad, el impacto, la urgencia y los tiempos de respuesta establecidos. 
      .tarjeta.p-4.pt-5.bg-secundario-s5
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-125(src='@/assets/curso/tema3/11.png' alt='')
        h5.mb-2.text-center Asignación del responsable 
        p.mb-0.text-center Designar al técnico de soporte o especialista, considerando sus competencias, disponibilidad y complejidad de la solicitud. 
      .tarjeta.p-4.pt-5.bg-secundario-s5
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-125(src='@/assets/curso/tema3/12.png' alt='')
        h5.mb-2.text-center Diagnóstico y solución 
        p.mb-0.text-center Identificar las causas de la falla o las necesidades del servicio y ejecutar las acciones técnicas correspondientes, escalando la solicitud cuando sea necesario. 
      .tarjeta.p-4.pt-5.bg-secundario-s5
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-125(src='@/assets/curso/tema3/13.png' alt='')
        h5.mb-2.text-center Verificación del servicio 
        p.mb-0.text-center Comprobar la efectividad de la intervención y validar el funcionamiento del equipo o servicio tecnológico. 
      .tarjeta.p-4.pt-5.bg-secundario-s5
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-125(src='@/assets/curso/tema3/14.png' alt='')
        h5.mb-2.text-center Documentación y cierre 
        p.mb-0.text-center Registrar las actividades realizadas, las soluciones implementadas y los resultados obtenidos, confirmar la atención del requerimiento y cerrar el ticket. 
      .tarjeta.p-4.pt-5.bg-secundario-s5
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-125(src='@/assets/curso/tema3/15.png' alt='')
        h5.mb-2.text-center Seguimiento y mejora continua 
        p.mb-0.text-center Analizar el historial de solicitudes, los tiempos de atención y la recurrencia de fallas para identificar oportunidades de mejora y fortalecer los planes de mantenimiento. 

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/20.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 Según las buenas prácticas establecidas, el sistema deberá almacenar una bitácora de servicios de cada dispositivo, también contar con la hoja de vida de cada uno de ellos, permitir el seguimiento e indicarle al usuario final que su solicitud fue resuelta; este a su vez podrá calificar el servicio recibido y así se van generando varios indicadores de calidad según corresponde, por ejemplo: los tiempos de respuesta, indicadores de gestión, cantidad de servicios atendidos al mes por el equipo y por cada técnico, entre otros. 
    
    p.mb-5 A continuación, se presenta un sitio web en el cual se podrá realizar una prueba por un periodo de 45 días para conocer el proceso de administración de un servicio y los recursos de red según las normas, estándares y modelos internacionales de administración TI. 

    .row.justify-content-center.z-2
      .col-xl-10
        .tarjeta.bg-grad-primario.p-4.py-3.mb-5
          .row.justify-content-around.align-items-center
            .col-3.col-sm-2.d-none.d-lg-block
              figure
                img.imgw-135(src="@/assets/curso/common/nube.png")
            .col
              .row.justify-content-between.align-items-center
                .col.mb-3.mb-sm-0
                  h4.mb-1 Explore GLPI: herramienta para la gestión de servicios y atención de tickets de TI 
                  p.mb-0 Se invita al aprendiz a explorar la plataforma GLPI para conocer sus funcionalidades en la gestión de tickets, la atención de incidentes y la administración de activos tecnológicos. 
                .col-sm-auto
                  a.boton.color-acento-botones(href="#" target="_blank")
                    span Recurso
                    i.fas.fa-link

    .row.justify-content-center.z-2
      .col-xl-10
        p.mb-0 Este es un recurso online que permite la administración de la plataforma tecnológica en una organización, hace uso de un plugin que permite reconocer todos los dispositivos de hardware conectados a la misma, posteriormente genera un inventario de dispositivos para los cuales estructura un plan de administración, control y seguimiento. 

    separador
    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.3 Normas y estándares de los #[em data center]
    
    .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/16.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La implementación y operación de los centros de datos (data centers) requiere el cumplimiento de criterios técnicos que permitan garantizar la seguridad, disponibilidad, confiabilidad y eficiencia de la infraestructura tecnológica. Para ello, existen normas y estándares nacionales e internacionales que orientan su diseño, construcción, administración y mantenimiento, contribuyendo a reducir los riesgos operativos, optimizar los recursos y favorecer la continuidad de los servicios de TI. 

    .row.justify-content-center.z-2
      .col-xl-10
        .tarjeta.bg-grad-primario.p-4.py-3
          .row.justify-content-around.align-items-center
            .col-3.col-sm-2.position-relative.d-none.d-lg-block
              figure.position-relative
                img.position-custom.position-custom--video.imgw-135(src="@/assets/curso/common/video.png")
            .col
              .row.justify-content-between.align-items-center
                .col.mb-3.mb-sm-0
                  h4.mb-1 Centro de datos 
                  p.mb-0 A través del siguiente vídeo podrá conocer sobre las normas y estándares vigentes para la certificación de un #[em data center]. 
                .col-sm-auto
                  a.boton.color-acento-botones(href="https://www.youtube.com/watch?v=m9r73opxikg" target="_blank")
                    span Ver video
                    i.fas.fa-play

    separador
    #t_3_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.4 Normas y estándares nacionales e internacionales

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        .bg-img-contenido.p-4.py-3.rounded-4.mb-3
          .row.justify-content-between.align-items-center
            .col-lg-1.d-none.d-lg-block
              figure
                img.mb-4.mb-lg-0(src="@/assets/curso/tema3/21.png", alt="" data-aos="zoom-in-down")
            .col-lg-11
              p.mb-0 Algunas certificaciones son requisitos obligatorios para el funcionamiento del data center, algunas otras son sugerencias de operación, administración y control del mismo. 
        p.mb-4.mb-lg-0 Gracias al anexo técnico se pueden conocer las generalidades del data center, los estándares, reglamentos y buenas prácticas que se consideran implementar, especificaciones técnicas como el área para la planta eléctrica, UPS, espacios generales, cuartos de operaciones, máquinas, mecánicos, entre otros. Además, los sistemas que el contratista debe proveer como cableado estructurado, sistema eléctrico, aire acondicionado, sistema de control de fuego y acceso, monitoreo, iluminación, entre otros. 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema3/17.png", alt="")
    
    .bg-terciario.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema3/18.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Se presentan las proyecciones de los sistemas eléctricos, normatividad para cada cuarto según requerimientos, equipos y dispositivos que irán en el centro de datos incluidas las sillas y los escritorios según la reglamentación técnica. Se presenta una tabla con el total de dispositivos eléctricos y las cargas que cada uno posee, tabla que permite calcular el total de carga (potencia total) que debe soportar la planta eléctrica, UPS y sistema eléctrico.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/19.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 Para listar las pautas del mantenimiento, ya sea preventivo, predictivo o correctivo en un centro de datos, es imprescindible que se conozcan los criterios de manejo de incidentes según la normativa vigente y los estándares, por ello se tratará este tema que le permitirá reconocer a los actores en el proceso de prestación de servicios de mantenimiento a un data center, la estructura de distribución de los servicios y los tiempos de respuesta estimados según corresponda.

    .row.justify-content-center.z-2
      .col-xl-10
        .tarjeta.bg-grad-primario.p-4.py-3.mb-5
          .row.justify-content-around.align-items-center
            .col-3.col-sm-2.position-relative.d-none.d-lg-block
              figure.position-relative
                img.position-custom.imgw-135(src="@/assets/curso/tema1/doc.png")
            .col
              .row.justify-content-between.align-items-center
                .col.mb-3.mb-sm-0
                  h4.mb-1 Criterios de manejo de incidentes 
                  p.mb-0 Para identificar los criterios de manejo de incidentes en el centro de datos según la normatividad vigente y los estándares, consulte el siguiente material.
                .col-sm-auto
                  a.boton.color-acento-botones(href="#" target="_blank")
                    span Recurso
                    i.fas.fa-file-download 


</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
