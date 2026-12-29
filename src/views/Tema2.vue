<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Centro de datos

    p Son tipos, características, componentes, normas y estándares (organismos nacionales e internacionales), ambientes de desarrollo e integración de plataformas. 
    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/1.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p Es importante conocer un data center real de Google ubicado en la ciudad de Oregón USA. Al realizar el recorrido virtual en 360º podrá conocer información relevante sobre niveles de acceso, ubicación y sistemas de protección, temas necesarios para comprender el por qué un data center es configurado de esa manera y por qué es tan importante su protección y vigilancia. 

    .row.justify-content-center.z-2
      .col-xl-10
        .tarjeta.bg-grad-primario.p-4.py-3.mb-5
          .row.justify-content-around.align-items-center
            .col-3.col-sm-2.position-relative.d-none.d-lg-block
              figure.position-relative
                img.position-custom.position-custom--video.imgw-135(src="@/assets/curso/common/video.png")
            .col
              .row.justify-content-between.align-items-center
                .col.mb-3.mb-sm-0
                  h4.mb-1 Google Data Center 360° Tour 
                  p.mb-0 Dar clic en el enlace de este video para conocer sobre el Google data center 360°
                .col-sm-auto
                  a.boton.color-acento-botones(href="https://www.youtube.com/watch?v=shdBRha_fi4" target="_blank")
                    span Descargar
                    i.fas.fa-file-download

    .bg-contenido.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema2/3.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Un data center o centro de datos, Centro de Procesamiento de Datos CPD, Internet data center IDC en inglés, Centro de Cómputo América Latina o Centro de Cálculo, hace referencia a la ubicación física donde se concentran todos los dispositivos tecnológicos que permiten que la red funcione y opere con normalidad. En la actualidad utilizamos servicios en nuestros dispositivos móviles como portátiles, teléfonos inteligentes o tablets sin percatarnos que todos y cada uno de esos servicios son suministrados por un equipo servidor conectado a un data center físico en algún lugar del mundo. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        p De acuerdo con la necesidad de cada usuario (empresas o clientes privados) se reserva un espacio físico en el data center, allí estarán albergados servidores que ofrecerán los “servicios” empresariales, según el tamaño de la empresa; el data center podrá disponer de salas completas, dispuestas a alojar armarios -#[em racks]- con infraestructura TI suficiente para soportarla. Los centros de datos implementan sistemas de seguridad y protección de la información como: sistema de alimentación eléctrico, alimentación de contingencia, refrigeración, sistema de cableado, sistema de detección y extinción de incendios, detectores de agua, humo, control de acceso y monitoreo.
        .bg-img-azul.p-4.rounded-4.py-3.mb-4.mb-lg-0
          .row.justify-content-center.align-items-center
            .col-xl-1.d-none.d-xl-block
              figure
                img(src='@/assets/curso/tema2/5.png', alt='')
            .col-xl-11
              p.mb-0 Los centros de datos modernos requieren de supervisión y seguimiento permanente, la domótica y los sensores se vuelven piezas requeridas para su operación. Aspectos como la humedad, temperatura, acceso, niveles de energía, entre otros, son elementos fundamentales cuyos niveles normales permiten que los servicios ofrecidos por el data center operen adecuadamente.
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema2/4.png", alt="")
    
    .row.justify-content-center.z-2
      .col-xl-10
        .tarjeta.bg-grad-primario.p-4.py-3.mb-5
          .row.justify-content-around.align-items-center
            .col-3.col-sm-2.position-relative.d-none.d-lg-block
              figure.position-relative
                img.position-custom.position-custom--video.imgw-135(src="@/assets/curso/common/video.png")
            .col
              .row.justify-content-between.align-items-center
                .col.mb-3.mb-sm-0
                  h4.mb-1 Centro de datos 
                  p.mb-0 A continuación, en el siguiente video, se profundizará sobre el manejo y la importancia de los centros de datos. 
                .col-sm-auto
                  a.boton.color-acento-botones(href="https://www.youtube.com/watch?v=w4h4vsglRe4" target="_blank")
                    span Descargar
                    i.fas.fa-file-download

    img(data-aos="fade-up", src="@/assets/curso/tema2/6.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 De acuerdo a la lista desarrollada por la empresa StakeScale, uno de los objetivos centrales con respecto a la reducción de la huella de carbono es permitir minimizar el impacto en el medio ambiente a través de la utilización de energías limpias, el uso del aire frío traído desde el exterior para refrigerar el centro de datos o la implementación de paneles solares para optimizar el consumo de energía eléctrica, utilización de elementos naturales que no deterioren la capa de ozono e implementación de energías 100 % limpias y renovables. 

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/7.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p La principal característica de un data center es suministrar servicios a sus usuarios finales, por tanto, son susceptibles a implementar tecnología de punta para su funcionamiento. 
        p.mb-0 Algunas de las funciones clave de un data center son: 
    
    .row.justify-content-center.mb-2
      .col-sm-8.col-lg-6.col-xl-4.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/8.png", alt="alt")
          .crd_hover_txt--body.p-4.pt-3
            h4.mb-3 Seguridad física y monitoreo 
            p.mb-0 Contar con sistemas de seguridad, vigilancia y monitoreo permanente que permitan garantizar el funcionamiento de la infraestructura tecnológica. 
      .col-sm-8.col-lg-6.col-xl-4.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/9.png", alt="alt")
          .crd_hover_txt--body.p-4.pt-3
            h4.mb-3 Cumplimiento normativo y técnico
            p.mb-0 Cumplir con las normas, estándares internacionales y buenas prácticas aplicables a la implementación, administración y operación de centros de datos. 
      .col-sm-8.col-lg-6.col-xl-4.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/10.png", alt="alt")
          .crd_hover_txt--body.p-4.pt-3
            h4.mb-3 Seguridad de la información
            p.mb-0 Aplicar mecanismos y sistemas de seguridad que permitan proteger los datos, preservar su integridad, confidencialidad y disponibilidad, y reducir las amenazas a los sistemas informáticos. 
      .col-sm-8.col-lg-6.col-xl-4.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/11.png", alt="alt")
          .crd_hover_txt--body.p-4.pt-3
            h4.mb-3 Gestión de fallas y mejora continua
            p.mb-0 Registrar, analizar y gestionar las fallas e incidentes presentados, con el propósito de retroalimentar los procesos y mejorar continuamente el funcionamiento del centro de datos. 
      .col-sm-8.col-lg-6.col-xl-4.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/12.png", alt="alt")
          .crd_hover_txt--body.p-4.pt-3
            h4.mb-3 Respaldo y recuperación de información
            p.mb-0 Realizar copias de seguridad e implementar mecanismos de respaldo de información, tanto dentro del centro de datos como en ubicaciones externas, para facilitar su recuperación ante fallas o incidentes. 
      .col-sm-8.col-lg-6.col-xl-4.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/13.png", alt="alt")
          .crd_hover_txt--body.p-4.pt-1.pt-sm-3
            h4.mb-3 Procesamiento y prestación de servicios
            p.mb-0 Ejecutar las operaciones de procesamiento, almacenamiento, transmisión de datos y prestación de los servicios tecnológicos para los cuales fue diseñado el centro de datos. 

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
                  h4.mb-1 Estándares y Normativas Nacionales e Internacionales para TI 
                  p.mb-0 Para conocer los Estándares y Normativas Nacionales e Internacionales para las TI que regulan todos los procesos y permiten establecer los parámetros de configuración y administración de un centro de datos y la Infraestructura tecnológica, lo invitamos a revisar el siguiente material de apoyo.
                .col-sm-auto
                  a.boton.color-acento-botones(href="https://www.youtube.com/watch?v=shdBRha_fi4" target="_blank")
                    span Recurso
                    i.fas.fa-file-download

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
                  h4.mb-1 Características técnicas y los componentes de un centro de datos 
                  p.mb-0 Para conocer las características técnicas y los componentes de un centro de datos y los ambientes de desarrollo e integración de plataformas, lo invitamos a revisar el siguiente material de apoyo.
                .col-sm-auto
                  a.boton.color-acento-botones(href="https://www.youtube.com/watch?v=shdBRha_fi4" target="_blank")
                    span Recurso
                    i.fas.fa-file-download


















</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
