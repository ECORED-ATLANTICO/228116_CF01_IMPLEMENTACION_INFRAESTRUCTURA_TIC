<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .bg-secundario.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/intro.png', alt='')  
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La transformación digital de las organizaciones ha incrementado la necesidad de implementar infraestructuras de tecnologías de la información (TI) seguras, eficientes y escalables. La evolución de los sistemas de procesamiento, almacenamiento y transmisión de datos, junto con la incorporación de tecnologías como la virtualización, la computación en la nube y la automatización exige nuevas capacidades técnicas para garantizar la disponibilidad de los servicios y la continuidad operativa. 
    
    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/intro-2.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 El componente formativo Implementación de TI y centro de datos aborda los fundamentos de la organización de la infraestructura tecnológica, la implementación y operación de centros de datos, los procedimientos de mantenimiento, la integración de servicios mediante redes convergentes y la aplicación de la informática forense para el tratamiento de evidencias digitales. 

    .bg-img-contenido.p-4.rounded-4.py-3(data-aos="fade-down")
      p.mb-0 A través de estos conocimientos, el aprendiz fortalecerá sus capacidades para participar en la implementación, administración y soporte de infraestructuras tecnológicas, aplicando estándares técnicos y buenas prácticas que favorezcan la seguridad de la información, la eficiencia operativa y la continuidad del negocio, en concordancia con las necesidades organizacionales y las exigencias actuales del sector de las tecnologías de la información y las comunicaciones (TIC). 

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
