<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Redes convergentes

    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema4/1.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Las redes convergentes o multiservicio permiten integrar servicios de voz, datos y vídeo sobre un mismo protocolo de nivel de red, basadas en la comunicación IP, VoIP. Como podrá imaginar, una red convergente requiere de una infraestructura capaz de soportar diferentes servicios sobre la misma red de datos, haciéndola más robusta y multiservicio.

    .row.justify-content-center.align-items-center
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/2.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p Anteriormente las redes ofrecían servicios separados, gracias al protocolo IP, la integración de servicios de voz, datos y vídeos sobre una misma red se ha podido llevar a cabo, revolucionando la industria de las telecomunicaciones y posicionando Internet, dándole capacidad de transmisión de diferentes paquetes a través de la misma red, concepto que dio nacimiento a la comunicación celular, por ejemplo. 

    separador
    
    #t_4_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.1 Modelo de red de convergencia

    .row.justify-content-center.align-items-center.z-2
      .col-lg-9
        p Una red de convergencia basada en el protocolo IP se construye a través de tres elementos fundamentales: 
        .bg-img-azul.p-4.rounded-4.py-3.mb-3
          p.mb-0 El desarrollo tecnológico permite ofrecer múltiples servicios sobre una red (la red multipropósito basado en IP y el sistema de protocolos) para que la información fluya adecuadamente. 
        p.mb-4.mb-lg-0 La voz sobre IP o VoIP es un ejemplo de red convergente, eficiente, flexible y económico que permite la integración de la voz a través de paquetes utilizando el protocolo IP para su envío, así se podrá implementar sobre la infraestructura de red LAN un servicio de VoIP que permita la construcción de una red de convergencia que permita administrar una planta telefónica, llamadas y terminales telefónicas IP en el modelo. 
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema4/3.png", alt="")
    
    separador
    #t_4_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.2 Características de la arquitectura

    p Una red de convergencia basada en el protocolo IP se construye a través de tres elementos fundamentales: 

    img(data-aos="fade-up", src="@/assets/curso/tema1/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-2
          p.mb-0 La integración de voz y datos sobre una misma red indica que la infraestructura es multiservicio, soporta el tráfico de datos y voz, también podrá soportar tráfico según los requerimientos y la calidad de la infraestructura. Por tanto, las dos características fundamentales de una red convergente serán la flexibilidad y habilidad para reaccionar a los cambios del tráfico, con el fin de garantizar la prestación de los servicios. 

    .row.justify-content-center.align-items-center
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/5.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p Con la arquitectura MPLS y su mecanismo de ingeniería de tráfico TE, posibilita el control dinámico del flujo de datos para optimizar la utilización de los recursos según la carga de la red y “cambiarlos” a una red con carga más liviana o congestionada. 
        p.mb-0 La clave para el funcionamiento de las redes convergentes es destinar equipos con propósitos específicos, así se podrán generar soluciones que permitan escalar satisfaciendo las necesidades organizacionales. 

    separador
    #t_4_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.3 Retos técnicos sobre redes convergentes

    .bloque-texto-g.bloque-texto-g--inverso.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/6.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La integración de servicios de voz, datos y video sobre una misma infraestructura de red plantea desafíos técnicos que pueden afectar el rendimiento y la calidad de las comunicaciones. Para garantizar una transmisión eficiente, estable y confiable, es necesario identificar y controlar los factores que inciden en el flujo de información. Entre los principales retos técnicos de las redes convergentes se encuentran la pérdida de paquetes, el retardo de paquetes y las variaciones en el retardo.

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/7.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        TabsA
          .tarjeta.bg-secundario-s5.p-4(titulo="Pérdida de paquetes")
            p.mb-0 La pérdida de paquetes afecta la calidad de los datos transmitidos, especialmente en las comunicaciones de voz. Para reducir su impacto, se emplean técnicas como la optimización del ancho de banda, la sustitución por silencio o ruido blanco, la repetición e interpolación de paquetes, el intercalado de tramas y la corrección de errores, favoreciendo la calidad y continuidad de la transmisión. 
          .tarjeta.bg-secundario-s5.p-4(titulo="Retardo de paquetes")
            p.mb-0 En las comunicaciones de voz, se considera aceptable un retardo inferior a 150 ms. Los principales tipos de retardo son: de códec, asociado a la conversión y compresión de datos; de serialización, relacionado con la longitud del paquete; de encolamiento, generado por la espera para su transmisión; y de propagación, correspondiente al tiempo de desplazamiento de la señal. 
          .tarjeta.bg-secundario-s5.p-4(titulo="Variaciones en el retardo")
            p.mb-0 La varianza de los tiempos entre llegadas de paquetes al receptor (jitter), es impactante para la VoIP ocasionado por el mismo retardo, así un paquete perdido afecta la calidad de la voz; dichas variaciones se presentan por ejemplo en la cola de salida y la posibilidad latente de que cada paquete tome una ruta diferente dentro de la red IP. 

    p.mb-4 En redes que requieran mayor tráfico de paquetes se deberán especificar los siguientes aspectos: 

    .fullwidth-bg.fullwidth-bg--2
    .row.justify-content-center.mb-4.z-2
      .col-sm-8.col-lg-6.col-xl-4.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema4/8.png", alt="alt")
          .crd_hover_txt--body.p-4.pt-3
            h4.mb-3 Calidad de servicio (QoS) 
            p.mb-0 Implementar mecanismos que permitan reducir los errores, minimizar la pérdida de paquetes y la latencia, garantizar la asignación del ancho de banda requerido y optimizar el tráfico de la red. 
      .col-sm-8.col-lg-6.col-xl-4.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema4/9.png", alt="alt")
          .crd_hover_txt--body.p-4.pt-3
            h4.mb-3 Integración de servicios multimedia
            p.mb-0 Incorporar servicios que requieran la transmisión de video, como videoconferencias, bibliotecas digitales, telemedicina, plataformas educativas y otras aplicaciones multimedia. 
      .col-sm-8.col-lg-6.col-xl-4.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema4/10.png", alt="alt")
          .crd_hover_txt--body.p-4.pt-1.pt-sm-3
            h4.mb-3 Optimización del transporte de paquetes
            p.mb-0 Aplicar mecanismos de transporte, compresión y control de paquetes para optimizar el tráfico de la red, reducir los errores y minimizar la degradación de la calidad de la transmisión. 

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
                  h4.mb-1 Redes convergentes 
                  p.mb-0 Para conocer más sobre redes convergentes, consulte el siguiente artículo.
                .col-sm-auto
                  a.boton.color-acento-botones(href="https://revistas.umng.edu.co/index.php/rcin/article/view/1269/1006" target="_blank")
                    span Recurso
                    i.fas.fa-link

    separador
    #t_4_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.4 Sistema de telefonía

    .row.justify-content-center.align-items-center
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/11.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p La telefonía se ha convertido en el servicio más usado a través de la conexión entre dispositivos celulares, en su comienzo fue análoga y en la actualidad es completamente digital, también conocida como celda o célula y por ello recibe el nombre de tecnología celular. 
        p La infraestructura técnica del sistema telefónico está conformada por la red de comunicación y los terminales. 
        .bg-img-primario.p-4.rounded-4.py-3
          p.mb-0 Se ha convertido en un instrumento de comunicación indispensable en el siglo XXI y permite desarrollar las actividades del día a día a través del teléfono móvil. Recordemos que anteriormente la telefonía al ser análoga dependía de un cable de cobre conectado a una central y al terminal que permitía establecer la comunicación entre el emisor y el receptor, pero ambos debían permanecer “conectados” en la llamada a través de un dispositivo fijo conectado a un RJ11. 

    separador
    #t_4_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.5 Características

    p Las redes convergentes en la nube son una solución que permite integrar servicios de voz, datos y vídeo sobre un mismo protocolo de nivel de red, basadas en la comunicación IP, VoIP. Como podrá imaginar, una red convergente requiere de una infraestructura capaz de soportar diferentes servicios sobre la misma red de datos, haciéndola más robusta y multiservicio.

    img(data-aos="fade-up", src="@/assets/curso/tema4/12.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-2
          p.mb-0 La telefonía móvil combina una red de estaciones, centrales telefónicas y terminales, así el móvil genera una solicitud de conexión (llamada) que llega a la estación por medio de antenas, allí se ubica el móvil receptor y se envía el enlace para generar la comunicación entre dos terminales. Durante el proceso intervienen aspectos como las antenas, las estaciones, sistemas de computación y medios de transporte (radio enlace, satelital, digital). Se deben tener presente aspectos como la cobertura de la señal y su potencia, adicionalmente la velocidad de carga y descarga de datos para conocer los tipos de comunicación celular, como se verá a continuación. 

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
                  h4.mb-1 Tipos de redes de comunicación 
                  p.mb-0 Para conocer sobre los tipos de redes de comunicación, convergencia de la telefonía móvil, dispositivos inteligentes y sus características principales, además de las aplicaciones y la conectividad, le invitamos a revisar el material.
                .col-sm-auto
                  a.boton.color-acento-botones(href="https://www.youtube.com/watch?v=shdBRha_fi4" target="_blank")
                    span Recurso
                    i.fas.fa-file-download

</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
