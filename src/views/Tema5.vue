<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Informática forense
    
    img(data-aos="fade-up", src="@/assets/curso/tema5/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 La tecnología ha crecido a pasos gigantescos desde su aparición; en la actualidad el procesamiento de datos e información se realiza de manera ágil, sin embargo, los mismos pueden ser vulnerados a través de estrategias que infringen la privacidad y seguridad en los sistemas de información. Los ataques a los sistemas son cada vez más frecuentes, daños en bases de datos, sustracción de información personal, vulnerabilidades en los sistemas que permiten que personas inescrupulosas accedan a contenido confidencial sin autorización. La informática forense es una estrategia analítica que permite identificar, proteger, mitigar y salvaguardar la información, también permite realizar seguimiento, auditoría y control sobre desde qué dispositivo se realizó el ataque al sistema “escena del delito”, además de identificar la huella digital que quedó una vez se cometió el acceso no autorizado. 

    p.mb-5 A continuación, se citan algunos ejemplos de noticias acerca de “ataques” a los sistemas masivos de información: 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-secundario-s5")
          div(titulo="Ciberataque a Facebook: millones de cuentas expuestas")
            div
              p Aborda un incidente de seguridad que dejó expuestas cerca de 50 millones de cuentas de Facebook, evidenciando los riesgos asociados a la protección de la información personal. 
              a.boton.color-acento-botones(href="https://www.bbc.com/mundo/noticias-45685066" target="_blank")
                span Enlace
                i.fas.fa-link

          div(titulo="Anonymous anuncia un ataque contra Facebook")
            div
              p Presenta el anuncio de una amenaza informática contra Facebook en 2011, motivada por las denuncias del colectivo sobre el tratamiento de los datos personales y la privacidad de los usuarios. 
              a.boton.color-acento-botones(href="https://es.wikinews.org/wiki/%27Anonymous%27_anuncia_ataque_a_Facebook_para_el_5_de_noviembre" target="_blank")
                span Enlace
                i.fas.fa-link

          div(titulo="Presecuestro de cuentas en redes sociales")
            div
              p Expone vulnerabilidades en plataformas como Instagram y LinkedIn que podrían permitir el acceso no autorizado a cuentas incluso antes de que sus legítimos usuarios las registren. 
              a.boton.color-acento-botones(href="https://www.itmastersmag.com/noticias-analisis/ataques-presecuestro-acceden-a-cuentas-de-instagram-y-linkedin-antes-de-ser-creadas/" target="_blank")
                span Enlace
                i.fas.fa-link
          div(titulo="Ciberataques empresariales y error humano")
            div
              p Analiza el incremento de los ciberataques empresariales reportado en 2021 y destaca la importancia de la prevención, la capacitación del personal y la protección de los sistemas informáticos. 
              a.boton.color-acento-botones(href="https://www.20minutos.es/tecnologia/ciberseguridad/los-ciberataques-en-empresas-aumentaron-un-150-y-el-principal-vector-de-entrada-de-virus-es-el-error-humano-5004982/" target="_blank")
                span Enlace
                i.fas.fa-link
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema5/2.png", alt="")

    p.mb-4 Es importante recordar que, sin importar el tipo de dispositivo utilizado, desde que cuente con acceso a Internet y tenga almacenada información valiosa para el usuario, este podrá ser víctima de un ataque cibernético. 

    .bloque-texto-g.bloque-texto-g--inverso.color-terciario.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema5/3.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 En efecto y dada la facilidad de compartir información, las personas envían imágenes, pero no son conscientes que detrás de cada una de ellas se encuentran metadatos que entregan información valiosa como dispositivo que tomó la fotografía, tiempo, ubicación geográfica (georreferenciación) exposición, entre otros. Así, si una persona comparte con frecuencia fotografías, las personas podrán reconocer la ubicación de sus sitios frecuentes sin necesidad de consultar; por tanto, no solamente se puede ser víctima de un ciberataque, sino que sin darse cuenta se están cometiendo errores en la seguridad de la información, en casi todas las ocasiones por desconocimiento. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-lg-1.d-none.d-lg-block
        figure
          img.imgw-56(src="@/assets/curso/tema5/4.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 Ahora, la definición de informática forense es un proceso para la recopilación, análisis y presentación de información que sirva como evidencia. Entendido de otra manera, es la unión del derecho y la informática para presentar ante un tribunal de justicia las evidencias necesarias y que estas sean admisibles, esto encaminado a revelar algún ataque cibernético. 

    .row.justify-content-center.z-2.mb-5
      .col-xl-10
        .tarjeta.bg-grad-primario.p-4.py-3.mb-5
          .row.justify-content-around.align-items-center
            .col-3.col-sm-2.position-relative.d-none.d-lg-block
              figure.position-relative
                img.position-custom.imgw-135(src="@/assets/curso/tema1/doc.png")
            .col
              .row.justify-content-between.align-items-center
                .col.mb-3.mb-sm-0
                  h4.mb-1 Aplicación de la informática forense y las tendencias de los ecosistemas tecnológicos 
                  p.mb-0 Para conocer sobre la aplicabilidad de la informática forense y las tendencias de los ecosistemas tecnológicos, lo invitamos a revisar el siguiente documento.
                .col-sm-auto
                  a.boton.color-acento-botones(href="https://www.youtube.com/watch?v=shdBRha_fi4" target="_blank")
                    span Recurso
                    i.fas.fa-file-download

    .row.justify-content-center.mb-4.align-items-center.z-2
      .col-lg-10
        .bg-audio.rounded-4.p-4.py-xl-0
          .row.align-items-center.justify-content-center
            .col-sm-8.col-lg-8.p-4
              p A continuación, se invita a consultar el pódcast: 
              TarjetaAudio.mb-3(
                texto="UNA RED, MUCHOS SERVICIOS: CONECTIVIDAD Y SEGURIDAD DIGITAL "
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
                @audio-hover="mostrarIndicadorTarjetaAudio = true")
            .col-8.col-sm-4.col-lg-3
              figure
                img.mb-4.mb-sm-0(src="@/assets/curso/common/mic.png", alt="")


</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
