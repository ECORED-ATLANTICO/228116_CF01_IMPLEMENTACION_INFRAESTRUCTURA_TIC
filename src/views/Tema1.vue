<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Titulo de primer nivel

    img(data-aos="fade-up", src="@/assets/curso/tema1/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 La implementación de una infraestructura tecnológica requiere una estructura organizada que permita articular los recursos, las responsabilidades y los procesos necesarios para el funcionamiento de los servicios de TI. Una adecuada organización facilita la coordinación de las actividades técnicas y operativas, optimiza el aprovechamiento de los recursos y contribuye al cumplimiento de los objetivos institucionales. Asimismo, permite establecer mecanismos de gestión y control que favorezcan la eficiencia, la seguridad de la información y la capacidad de respuesta ante las necesidades tecnológicas de las organizaciones.

    .fullwidth-bg.fullwidth-bg--1
    separador

    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.1 Infraestructura tecnológica

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/2.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p La infraestructura tecnológica hace referencia a todo componente físico que la conforma: distribución espacial, eléctrica, red de datos, equipos de cómputo, servidores, terminales IP y todo aquello que pueda ser integrado al sistema como cámaras de vigilancia, sensores y demás. Conocer la infraestructura tecnológica permite identificar cada elemento como parte de un todo y garantizar que con su funcionamiento no se presentarán novedades para los usuarios finales.
        p.mb-0 A continuación, se identifica la clasificación de los dispositivos de la infraestructura tecnológica en un centro de datos: 

    .titulo-sexto.color-acento-contenido.z-2
      h5 Tabla 1.
      span Clasificación de los dispositivos de la infraestructura tecnológica en un centro de datos
    .tabla-a.color-secundario.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #F0FCFE")
            th(colspan="2") Equipos y dispositivos
            th(colspan="3") Equipos de comunicación y seguridad de red 
            th(colspan="2") Infraestructura física y de soporte 
        tbody(style="background-color: #FFFFFF")
          tr
            td(colspan="2") #[strong Servidores físicos]
            td(colspan="3") Enrutadores (#[em routers]) 
            td(colspan="2") Cableado estructurado 
          tr
            td(colspan="2") #[strong Cámaras de seguridad]
            td(colspan="3") Modems 
            td(colspan="2") Sistema eléctrico
          tr
            td(colspan="2") #[strong Terminales IP]
            td(colspan="3") Conmutadores (#[em switches])
            td(colspan="2") Gabinetes y bastidores (#[em racks])
          tr
            td(colspan="2") #[strong Sensores ambientales]
            td(colspan="3") Puntos de acceso (#[em access points])
            td(colspan="2") Sistemas de puesta a tierra
          tr
            td(colspan="2") #[strong Sistemas de almacenamiento NAS]
            td(colspan="3") Cortafuegos (#[em firewalls]) 
            td(colspan="2") Sistemas de alimentación ininterrumpida (UPS) 
          tr
            td(colspan="2") #[strong Sistemas de almacenamiento SAN]
            td(colspan="3") Balanceadores de carga 
            td(colspan="2") Plantas eléctricas
          tr
            td(colspan="2") #[strong Unidades de almacenamiento SSD y HDD ]
            td(colspan="3") Pasarelas de red (#[em gateways])
            td(colspan="2") Sistemas de climatización y refrigeración
          tr
            td(colspan="2") #[strong Consolas de administración KVM]
            td(colspan="3") Transceptores de fibra óptica
            td(colspan="2") Paneles de conexión (#[em patch panels])
          tr
            td(colspan="2") #[strong Dispositivos de control de acceso]
            td(colspan="3") Controladores de redes inalámbricas
            td(colspan="2") Bandejas y canalizaciones de cableado
          tr
            td(colspan="2") #[strong Equipos de respaldo de datos]
            td(colspan="3") Sistemas de detección y prevención de intrusiones (IDS/IPS)
            td(colspan="2") Sistemas de detección y extinción de incendios
          tr
            td(colspan="2") #[strong Equipos de monitoreo ambiental]
            td(colspan="3") Concentradores VPN
            td(colspan="2") Unidades de distribución de energía (PDU)
          tr
            td(colspan="2") #[strong Equipos de administración y monitoreo de servidores]
            td(colspan="3") Dispositivos de optimización de redes WAN
            td(colspan="2") Sistemas de iluminación y señalización de emergencia

    .bg-img-contenido.bg-img-contenido--alto.p-4.py-3.py-xl-1.rounded-4.mb-5
      .row.justify-content-center.align-items-center
        .col-lg-8
          p.mb-4.mb-lg-0 #[strong Ejemplo:] en un edificio bancario existe un cuarto exclusivo para ubicar el centro de datos, allí se encuentran dispositivos como: servidores, #[em racks] con #[em switch], #[em routers], módems, pantallas, sensores, red eléctrica, cableada, y lo necesario para permitir su funcionamiento. Todos estos componentes integran la infraestructura tecnológica, pero no podemos dejar de lado el edificio como tal; construir un ambiente apropiado para albergar tecnología requiere de conocimientos de normatividad dado que es indispensable velar porque variables como la temperatura, humedad e incluso nivel de acceso, se garanticen en una disponibilidad del 100 % 24 / 7 (24 horas al día por 7 días a la semana). Factores como la altura, volumen, capacidad de carga, hasta el piso, deben ser revisados con detalle y por ello es importante estudiar estos temas a profundidad. 
        .col-lg-4
          figure
            img.imgw-314(src="@/assets/curso/tema1/3.png", alt="")

    .row.justify-content-center.z-2
      .col-xl-10
        .tarjeta.bg-grad-primario.p-4.py-3
          .row.justify-content-around.align-items-center
            .col-3.col-sm-2.position-relative.d-none.d-lg-block
              figure.position-relative
                img.position-custom.imgw-135(src="@/assets/curso/tema1/doc.png")
            .col
              .row.justify-content-between.align-items-center
                .col.mb-3.mb-sm-0
                  h4.mb-1 Características de la infraestructuraence
                  p.mb-0 Si desea conocer sobre las características de la infraestructura de red, criterios de dimensión de un data center, criterios de gestión de servidores y modelos de gestión TI, por favor consulte el siguiente material
                .col-sm-auto
                  a.boton.color-acento-botones(href="https://www.youtube.com/watch?v=shdBRha_fi4" target="_blank")
                    span Descargar
                    i.fas.fa-file-download

    separador

    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.2 Red de datos

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/5.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Una red de datos no es más que la interconexión física que existe entre varios dispositivos y que permite la transmisión de información de un equipo a otro o a los demás que están conectados; es decir, una red de datos permite el intercambio de información de manera directa utilizando un medio de comunicación. Al momento de hablar con otras personas, se requiere de un medio de comunicación, un emisor y un receptor, ¿verdad? Así mismo funciona una red de datos, el emisor corresponde al equipo host que desea enviar la información, el medio será cableado, el mismo aire a través de una conexión wifi y el equipo receptor se convierte en aquel para el cual fue enviado el mensaje inicial. Así bien, las redes de datos se pueden crear entre dos dispositivos a través de un cable cruzado, conectados a través de una conexión wifi, dispositivo bluetooth, infrarrojo o todo aquel que permita el intercambio de datos de un equipo al otro. 

    .fullwidth-bg.fullwidth-bg--2
    separador

    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.3 Modelos de referencia

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/6.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p Los protocolos de red generalmente están estructurados en capas, La Organización Internacional para la Estandarización (ISO) ha diseñado el modelo de referencia de Interconexión de Sistemas Abiertos (OSI) que implementa 7 capas según la actividad de la red y cada uno de ellos tiene asociado uno o más protocolos. “Las capas representan las operaciones de transferencia de datos comunes a todos los tipos de transferencias de datos entre las redes de cooperación”.
    p.mb-5.z-2 En la siguiente tabla se describen las diferentes capas del modelo OSI: 

    .titulo-sexto.color-acento-contenido.z-2
      h5 Tabla 2.
      span Capas del modelo OSI
    .tabla-a.color-secundario.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #F0FCFE")
            th Nro. Capa
            th Comunicación 
            th(colspan="3") Red
        tbody(style="background-color: #FFFFFF")
          tr
            td #[strong 7]
            td Aplicación
            td(colspan="3") Servicios y aplicaciones que conocemos para realizar la transferencia de datos entre equipos, que podemos utilizar fácilmente desde cualquier ordenador. 
          tr
            td #[strong 6]
            td Presentación
            td(colspan="3") Establece un sistema de comunicación que garantice que ambos “leen” el mismo lenguaje, es decir, el sistema que recibe comprende con facilidad la información que le fue enviada a través de la red. 
          tr
            td #[strong 5]
            td Sesión
            td(colspan="3") Para garantizar que la comunicación en la red se realizará únicamente entre los dos dispositivos señalados y que no habrá posibles pérdidas de datos, se debe entablar una sesión que administre y termine la conexión. Esta capa garantiza la administración entre los sistemas que cooperan. 
          tr
            td #[strong 4]
            td Transporte
            td(colspan="3") Permite crear un sistema de envío de datos por paquetes que garantiza que la información enviada será la misma que se recibe en el otro dispositivo en la red. 
          tr
            td #[strong 3]
            td Red
            td(colspan="3") Los vínculos permiten crear esos enlaces entre los dispositivos físicos en la red, la red permite que se puedan identificar cada uno de ellos y transferir la información ya sea en la red LAN o en redes externas. 
          tr
            td #[strong 2]
            td Vínculo de datos
            td(colspan="3") Una vez se reconoce el componente físico en la red, se deben establecer los sistemas de comunicación entre los que se desea crear una “conexión”, esta capa permite administrar la transferencia de datos a través de la red. 
          tr
            td #[strong 1]
            td Física
            td(colspan="3") Corresponde al #[em hardware] de red, sus características y operabilidad. Permite identificar el “dispositivo” y reconocerlo en la red. 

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
                  h4.mb-1 Modelo OSI
                  p.mb-0 Para conocer más sobre el modelo OSI, el sistema de direccionamiento IP, protocolos de enrutamiento y las características de los sistemas de cableado estructurado, sistemas de almacenamiento y sistemas en la nube, consulte el siguiente material
                .col-sm-auto
                  a.boton.color-acento-botones(href="https://www.youtube.com/watch?v=shdBRha_fi4" target="_blank")
                    span Descargar
                    i.fas.fa-file-download


</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
