<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/sintesis.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p El componente formativo Implementación de TI y centro de datos integra los conocimientos necesarios para comprender la organización y funcionamiento de la infraestructura tecnológica, sus equipos, dispositivos, redes de comunicación y sistemas de procesamiento y almacenamiento de información. 
        p La adecuada operación de los centros de datos requiere aplicar normas, estándares, protocolos de mantenimiento y buenas prácticas de gestión de servicios de TI, que favorezcan la atención de incidentes, la seguridad, la disponibilidad y la continuidad operativa. 
        .bg-img-azul.p-4.rounded-4.py-3
          p.mb-0 Igualmente, se reconoce la importancia de las redes convergentes, sus retos técnicos y los fundamentos de la informática forense para el tratamiento de evidencias digitales. Estos conocimientos fortalecen las capacidades del aprendiz para implementar, administrar y brindar soporte a infraestructuras tecnológicas, respondiendo a las necesidades y exigencias del entorno empresarial.      

    .row.justify-content-center
      .col-lg-12
        figure
          img.mb-5(src="@/assets/curso/sintesis.svg", alt="La figura presenta el esquema jerárquico que organiza los contenidos del componente formativo Implementación de TI y centro de datos; la cual representa la organización de los conocimientos necesarios para comprender la implementación, administración y funcionamiento de los recursos tecnológicos en una organización. Se relacionan aspectos asociados a la conectividad, la disponibilidad de los servicios, la conservación de los equipos, el cumplimiento de criterios técnicos y la protección de la información. En conjunto, estos elementos orientan al aprendiz hacia el desarrollo de capacidades que favorezcan la eficiencia, la seguridad y la continuidad operativa de los sistemas tecnológicos.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
