export default {
  global: {
    Name: 'Implementación de TI y centro de datos',
    Description:
      'A través de este componente formativo se conocerá la importancia de un centro de datos en una empresa y la gestión administrativa necesaria para su funcionamiento. Además de la planificación de actividades para el adecuado mantenimiento de la infraestructura de las tecnologías de la información.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Esquema organizativo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Infraestructura tecnológica',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Red de datos',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Modelos de referencia',
            hash: 't_1_3',
          },
        ],
      },

      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Centro de datos',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Mantenimiento',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Tipos',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Protocolo de mantenimiento',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Normas y estándares de los data center',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Normas y estándares nacionales e internacionales',
            hash: 't_3_4',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Redes convergentes',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Modelo de red de convergencia',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Características de la arquitectura',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Retos técnicos sobre redes convergentes',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Sistema de telefonía',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Características',
            hash: 't_4_5',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Informática forense',
        desarrolloContenidos: true,
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Activo tecnológico',
      significado:
        'Recurso físico o lógico que posee valor para una organización y contribuye al funcionamiento de los servicios de tecnologías de la información.',
    },
    {
      termino: 'Ancho de banda',
      significado:
        'Capacidad máxima de un canal de comunicación para transmitir datos durante un periodo determinado, generalmente expresada en bits por segundo.',
    },
    {
      termino: 'Cableado estructurado',
      significado:
        'Sistema organizado de cables, conectores y dispositivos que facilita la transmisión de datos, voz y video dentro de una infraestructura tecnológica.',
    },
    {
      termino: 'Centro de datos (<em>data center</em>)',
      significado:
        'Instalación física diseñada para alojar equipos informáticos, sistemas de almacenamiento y dispositivos de comunicación destinados al procesamiento y gestión de la información.',
    },
    {
      termino: 'Ciberataque',
      significado:
        'Acción malintencionada dirigida a comprometer la seguridad, integridad, confidencialidad o disponibilidad de los sistemas informáticos y la información.',
    },
    {
      termino: 'COBIT',
      significado:
        'Marco de referencia para el gobierno y la gestión de las tecnologías de la información, orientado al control de los procesos, los riesgos y los recursos tecnológicos.',
    },
    {
      termino: 'Computación en la nube (<em>cloud computing</em>)',
      significado:
        'Modelo tecnológico que permite acceder a recursos informáticos, aplicaciones y servicios de almacenamiento y procesamiento mediante una red, generalmente internet.',
    },
    {
      termino: 'Conmutador (<em>switch</em>)',
      significado:
        'Dispositivo de red que conecta diferentes equipos y dirige las tramas de datos hacia sus destinos correspondientes dentro de una red local.',
    },
    {
      termino: 'Copia de seguridad (<em>backup</em>)',
      significado:
        'Réplica de la información almacenada que permite recuperar los datos originales ante pérdidas, daños, fallas o incidentes de seguridad.',
    },
    {
      termino: 'Cortafuegos (<em>firewall</em>)',
      significado:
        'Sistema de seguridad que supervisa y controla el tráfico de red mediante reglas previamente establecidas, restringiendo las comunicaciones no autorizadas.',
    },
    {
      termino: 'Disponibilidad',
      significado:
        'Capacidad de un sistema, recurso o servicio tecnológico para permanecer accesible y operativo cuando los usuarios autorizados lo requieran.',
    },
    {
      termino: 'Enrutador (<em>router</em>)',
      significado:
        'Dispositivo encargado de dirigir paquetes de datos entre diferentes redes, determinando la ruta para alcanzar su destino.',
    },
    {
      termino: 'Escalabilidad',
      significado:
        'Capacidad de una infraestructura tecnológica para ampliar o reducir sus recursos y capacidades de acuerdo con las necesidades operativas.',
    },
    {
      termino: 'Evidencia digital',
      significado:
        'Información almacenada o transmitida mediante dispositivos electrónicos que puede utilizarse como elemento probatorio durante una investigación informática.',
    },
    {
      termino: 'GLPI',
      significado:
        'Plataforma de código abierto utilizada para administrar activos tecnológicos, gestionar solicitudes de servicio y realizar el seguimiento de incidentes informáticos.',
    },
    {
      termino: '<em>Hardware</em>',
      significado:
        'Conjunto de componentes físicos y dispositivos electrónicos que conforman un equipo o sistema informático.',
    },
    {
      termino: 'Incidente informático',
      significado:
        'Evento no planificado que genera una interrupción, disminución de la calidad o afectación de la seguridad de un servicio tecnológico.',
    },
    {
      termino: 'Informática forense',
      significado:
        'Disciplina especializada en la identificación, adquisición, preservación, análisis y documentación de evidencias digitales relacionadas con una investigación.',
    },
    {
      termino: 'Infraestructura tecnológica',
      significado:
        'Conjunto de recursos físicos y lógicos que soportan el procesamiento, almacenamiento, transmisión y administración de la información de una organización.',
    },
    {
      termino: 'ITIL (<em>Information Technology Infrastructure Library</em>)',
      significado:
        'Marco de buenas prácticas orientado a la gestión y mejora continua de los servicios de tecnologías de la información.',
    },
    {
      termino: 'Latencia',
      significado:
        'Tiempo transcurrido desde el envío de datos hasta su recepción en el destino a través de una red de comunicación.',
    },
    {
      termino: 'Mantenimiento correctivo',
      significado:
        'Intervención técnica realizada después de producirse una falla, con el propósito de restablecer las condiciones de funcionamiento de un equipo o sistema.',
    },
    {
      termino: 'Mantenimiento predictivo',
      significado:
        'Estrategia de mantenimiento basada en el monitoreo y análisis de variables operativas para anticipar posibles fallas y programar intervenciones.',
    },
    {
      termino: 'Mantenimiento preventivo',
      significado:
        'Conjunto de actividades programadas destinadas a reducir la probabilidad de fallas, conservar el rendimiento y prolongar la vida útil de los equipos.',
    },
    {
      termino: 'Mesa de servicios (<em>service desk</em>)',
      significado:
        'Punto de contacto entre los usuarios y el personal de TI, encargado de gestionar incidentes, solicitudes y requerimientos de servicios tecnológicos.',
    },
    {
      termino: 'Monitoreo',
      significado:
        'Proceso de supervisión sistemática de las condiciones operativas, el rendimiento y la disponibilidad de los recursos tecnológicos.',
    },
    {
      termino: 'Paquete de datos',
      significado:
        'Unidad de información organizada para su transmisión a través de una red, que contiene datos y elementos de control necesarios para su entrega.',
    },
    {
      termino: 'Pérdida de paquetes',
      significado:
        'Fenómeno que ocurre cuando uno o varios paquetes de datos transmitidos no llegan a su destino, afectando la calidad de la comunicación.',
    },
    {
      termino: 'Protocolo de mantenimiento',
      significado:
        'Conjunto de lineamientos y procedimientos estandarizados que orientan la planificación, ejecución, verificación y documentación de las intervenciones técnicas.',
    },
    {
      termino: 'QoS (<em>Quality of Service</em>)',
      significado:
        'Conjunto de mecanismos de calidad de servicio que permiten administrar y priorizar el tráfico de red, considerando el ancho de banda, la latencia y la pérdida de paquetes.',
    },
    {
      termino: '<em>Rack</em>',
      significado:
        'Estructura metálica estandarizada utilizada para instalar, organizar y proteger servidores, dispositivos de comunicación y otros equipos tecnológicos.',
    },
    {
      termino: 'Redes convergentes',
      significado:
        'Infraestructuras de comunicación que permiten integrar la transmisión de voz, datos y video mediante una misma plataforma de red.',
    },
    {
      termino: 'Redundancia',
      significado:
        'Incorporación de componentes, sistemas o recursos alternativos que permiten mantener la operación ante la falla de un elemento principal.',
    },
    {
      termino: 'Seguridad de la información',
      significado:
        'Conjunto de medidas, políticas y mecanismos destinados a preservar la confidencialidad, integridad y disponibilidad de la información.',
    },
    {
      termino: 'Servidor',
      significado:
        'Equipo o sistema informático que proporciona recursos, aplicaciones, información o servicios a otros dispositivos conectados a una red.',
    },
    {
      termino: 'SLA (<em>Service Level Agreement</em>)',
      significado:
        'Acuerdo de nivel de servicio que establece las condiciones, responsabilidades, tiempos de respuesta e indicadores de calidad para la prestación de un servicio tecnológico.',
    },
    {
      termino: '<em>Software</em>',
      significado:
        'Conjunto de programas, instrucciones y aplicaciones que permiten ejecutar funciones y administrar los recursos de un sistema informático.',
    },
    {
      termino: '<em>Ticket</em>',
      significado:
        'Registro individual de un incidente, solicitud o requerimiento de servicio que facilita su clasificación, asignación, atención y seguimiento.',
    },
    {
      termino: 'UPS (<em>Uninterruptible Power Supply</em>)',
      significado:
        'Sistema de alimentación ininterrumpida que proporciona energía eléctrica temporal ante interrupciones del suministro principal.',
    },
    {
      termino: 'Variación en el retardo (<em>jitter</em>)',
      significado:
        'Fluctuación en los tiempos de llegada de los paquetes de datos a su destino, que puede afectar la calidad de las comunicaciones en tiempo real.',
    },
    {
      termino: 'Virtualización',
      significado:
        'Tecnología que permite crear representaciones virtuales de servidores, sistemas operativos, redes o recursos de almacenamiento sobre una infraestructura física.',
    },
  ],
  referencias: [
    {
      referencia:
        'Avgerinou, M., et al. (2017). <em>Trends in Data Center Energy Consumption under the European Code of Conduct for Data Center Energy Efficiency</em>. <em>Energies</em>, 10(10), 1470.',
      link: 'https://www.mdpi.com/1996-1073/10/10/1470/htm',
    },
    {
      referencia:
        'Baud, J. (2020). ITIL® 4: Entender el enfoque y adoptar las buenas prácticas (DataPro). Ediciones ENI.',
      link: '',
    },
    {
      referencia:
        'Cabrera Duffaut, A., & Astudillo, C. (2019). Políticas de gestión de seguridad de la información, fundamentadas en la norma ISO/IEC 27001, centro de datos diseñado con el estándar ANSI/TIA 942. Dominio De Las Ciencias, (5), 132-158.',
      link: 'https://www.researchgate.net/publication/335507746_Pol.iticas_de_gestion_de_seguridad_de_la_informacion_fundamentadas_en_la_norma_ISOIEC_27001_centro_de_datos_disenado_con_el_estandar_ANSITIA_942',
    },
    {
      referencia:
        'Bustamante-Riaño, J. J. K. (2020). Avances de la informática forense en Colombia en los últimos cuatro años. Revista Ingeniería, Investigación y Desarrollo, (20), 69-78.',
      link: 'https://revistas.uptc.edu.co/index.php/ingenieria_sogamoso/article/view/13384/10880',
    },
    {
      referencia:
        'Nieto Paredes, L. D., & Palacios García, J. R. (2018). Propuesta de implementación de un modelo de gestión para el centro de procesamiento de datos perteneciente a la carrera de sistemas de la Universidad Politécnica Salesiana campus sur [Tesis de grado, Universidad Politécnica Salesiana]. Repositorio Institucional de la Universidad Politécnica Salesiana.',
      link: 'https://dspace.ups.edu.ec/bitstream/123456789/15917/1/UPS-ST003694.pdf',
    },
    {
      referencia:
        'Païola, P. (2021). Microsoft Azure: Gestione su Sistema de Información en la Nube (Recursos Informáticos). Ediciones ENI.',
      link: '',
    },
    {
      referencia:
        'Suarez-Cruz, I., et al. (2019). Unidades de climatización para centro de datos / <em>Climate control units for DataCenter</em>. Revista Vínculos, (16), 128-147.',
      link: 'https://revistas.udistrital.edu.co/index.php/vinculos/article/view/15273/15130',
    },
    {
      referencia:
        'Vega Luna, J., et al. (2019). Sistema de monitorización de puertas y ventanas de un centro de datos con IoT. Ingenius, Revista de Ciencia y Tecnología, (22), 72-79.',
      link: '',
    },
    {
      referencia:
        'Wahlroos, M., et al. (2017). <em>Utilizing data center waste heat in district heating – Impacts on energy efficiency and prospects for low-temperature district heating networks</em>. <em>Energy</em>, (140), 1228-1238.',
      link: 'https://doi.org/10.1016/j.energy.2017.08.078',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel de Jesús Paredes Maestre ',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Diana Zuleyi Cruz Gonzáles',
          cargo: 'Instructora G20',
          centro: 'Centro Biotecnológico del Caribe Regional Cesar',
        },
        {
          nombre: 'Margarita Inés Viloria Villegas',
          cargo: 'Profesional G04',
          centro: 'Centro Biotecnológico del Caribe Regional Cesar',
        },
        {
          nombre: 'Jhon Cesar Neita',
          cargo: 'Curador',
          centro: 'Instituto Alexander Von Humboldt',
        },
        {
          nombre: 'Daniel Jara Hurtado',
          cargo: 'Curador',
          centro: 'Instituto Alexander Von Humboldt',
        },
        {
          nombre: 'Jair Coll Gallardo',
          cargo: 'Evaluador Instruccional ',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Carmen Alicia Martínez Torres',
          cargo: 'Diseñadora de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Fabio Fonseca Arguelles',
          cargo: 'Desarrollador <i>full stack</i>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Zuleidy María Ruiz Torres',
          cargo: 'Guionista',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila ',
        },
        {
          nombre: 'Juan Felipe Cuenca Chacón',
          cargo: 'Guionista',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'María Carolina Tamayo López',
          cargo: 'Locutora',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramo',
          cargo: 'Locutor',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'José Eduardo Solano Rivero',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico ',
        },
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luis Gabriel Urueta',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
