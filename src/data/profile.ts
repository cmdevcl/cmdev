// Fuente única de contenido. La home (/) y el CV (/cv) leen de aquí.
// Todo sale del CV de Carlos del 14-12-2026 (public/cv). Sin teléfono ni RUT:
// no agregar cifras, clientes ni logros que no estén en el CV.

/** Mes del CV, en formato AAAA-MM. Las etapas en curso se dibujan hasta aquí. */
export const fechaCV = "2026-12";
export const fechaCVTexto = "14-12-2026";

export const persona = {
  nombre: "Carlos Muñoz Carrasco",
  nombreCorto: "Carlos Muñoz",
  cargo: "Data & BI Solutions Lead",
  bajada: "consultor senior en datos",
  ciudad: "Santiago, Chile",
  correo: "carlos.s.m.carrasco@gmail.com",
  linkedin: "linkedin.com/in/carlosmunozc",
  github: "github.com/cmdevcl",
  cvPdf: "/cv/CV_Carlos_Munoz_Carrasco_2026_ES.pdf",
  titular: "Hago informes de datos en los que una empresa puede confiar.",
  bajadaPortada:
    "Diseño informes en Power BI, la arquitectura que los alimenta y las reglas que los mantienen al día. Trabajo desde Santiago de Chile.",
  perfil: [
    "Más de 4 años diseñando y liderando soluciones de inteligencia de negocios, arquitectura, ingeniería, analítica y gobernanza de datos.",
    "Convierto problemas complejos y requerimientos ambiguos en soluciones útiles, confiables y mantenibles: entiendo el negocio, valido datos e indicadores y evalúo con criterio las alternativas.",
    "Trabajo para que cada solución quede documentada, que el equipo la pueda mantener y que no dependa del conocimiento de una sola persona.",
  ],
};

export interface Cifra {
  valor: number;
  prefijo?: string;
  unidad: string;
  texto: string;
  fuente: string;
}

/** Cifras que se pueden contar en el CV; "fuente" dice de dónde sale cada una. */
export const cifras: Cifra[] = [
  { valor: 4, prefijo: "más de", unidad: "años", texto: "En consultoría de datos", fuente: "desde diciembre de 2022" },
  { valor: 150, prefijo: "más de", unidad: "informes", texto: "Power BI refactorizados con un estándar de diseño", fuente: "Soho, educación superior" },
  { valor: 18, unidad: "organizaciones", texto: "Con proyectos reales", fuente: "listadas en el CV" },
  { valor: 12, unidad: "industrias", texto: "Desde minería hasta servicios sociales", fuente: "listadas en el CV" },
  { valor: 7, unidad: "certificaciones", texto: "Microsoft, Databricks, Securiti y Oracle", fuente: "listadas en el CV" },
];

export const especialidades: { nombre: string; texto: string }[] = [
  { nombre: "Business Intelligence", texto: "Productos analíticos, reportería ejecutiva y visualización con lógica confiable, narrativa clara y diseño de alto estándar." },
  { nombre: "Arquitectura e ingeniería", texto: "Selección tecnológica, integración, modelado, ETL/ELT, orquestación, automatización de datasets y soluciones de punta a punta." },
  { nombre: "Gobernanza y calidad", texto: "Definiciones, seguridad, trazabilidad, controles y reglas verificables; hojas de ruta, repositorios y documentación integral." },
  { nombre: "Analítica avanzada e IA", texto: "Minería de datos, modelos predictivos, segmentación, modelos de propensión y soluciones basadas en agentes aplicadas a problemas reales." },
  { nombre: "Riesgo y seguridad", texto: "Auditorías TI, ciberseguridad IT/OT, privacidad, IA responsable, seguridad de la información y recuperación ante desastres." },
];

export interface Etapa {
  id: string;
  empresa: string;
  /** Nombre corto para gráficos angostos. */
  corto?: string;
  cargo: string;
  area?: string;
  /** AAAA-MM */
  inicio: string;
  /** AAAA-MM, o null si sigue en curso. */
  fin: string | null;
  /** El CV solo trae años: se muestran años y la barra va punteada. */
  aprox?: boolean;
  lugar: string;
  modalidad: string;
  industria: string;
  logros: string[];
  tecnologias: string[];
}

/** De la más reciente a la más antigua, como en el CV. */
export const trayectoria: Etapa[] = [
  {
    id: "soho", empresa: "Soho", cargo: "Senior Consultant, Data Governance", inicio: "2026-02", fin: null,
    lugar: "Huechuraba", modalidad: "Presencial", industria: "Educación superior",
    logros: [
      "Concepción y liderazgo técnico y de diseño de la refactorización de más de 150 informes Power BI de un cliente de educación superior.",
      "Primer estándar institucional de diseño para Power BI, con guía maestra y kit de plantillas que permiten a una persona o a un agente de IA construir paneles con el mismo estándar.",
      "Rediseño y reconexión a un nuevo datalake en AWS de los paneles clave: institucional con seguridad por filas, retención por cohorte, estado de resultados, matrícula frente a metas y asistencia.",
      "Arquitectura objetivo con Power BI versionable en Git, reglas gobernadas, AWS Athena, Lake Formation y preparación para la Ley 21.719.",
    ],
    tecnologias: ["Power BI", "PBIP / PBIR / TMDL", "AWS Athena", "Lake Formation", "LF-Tags", "Python", "FastAPI", "SQL", "Node.js", "Git", "MCP", "IA agéntica"],
  },
  {
    id: "ey", empresa: "EY", cargo: "Senior Consultant, AI & Data", area: "Financial Services", inicio: "2025-07", fin: "2026-02",
    lugar: "Las Condes", modalidad: "Híbrido", industria: "Banca",
    logros: [
      "Dashboards ejecutivos y análisis de desempeño, presentados cada mes ante toda la Subgerencia Comercial Digital.",
      "Análisis pre y post campaña, segmentación y modelos de propensión para mejorar decisiones de inversión comercial.",
      "Apoyo en la migración desde un SQL Server sobresaturado y sin gobierno hacia un datalake en AWS.",
      "Automatización de datasets para Salesforce Marketing Cloud con Python, Athena, S3 y Step Functions, cuidando la privacidad de los datos.",
    ],
    tecnologias: ["Power BI", "AWS Athena", "S3", "Step Functions", "Python", "SQL Server", "Salesforce Marketing Cloud", "Analítica avanzada"],
  },
  {
    id: "kpmg", empresa: "KPMG Chile", corto: "KPMG", cargo: "Senior Consultant, Digital Transformation", area: "Advisory", inicio: "2024-12", fin: "2025-07",
    lugar: "Las Condes", modalidad: "Híbrido", industria: "Servicios profesionales",
    logros: [
      "Proyectos de Business Intelligence, ingeniería de datos, automatización y People Analytics.",
      "Evaluaciones de ciberseguridad IT/OT, NIST CSF 2.0, privacidad de datos, uso de IA y gobernanza.",
      "Charlas internas para toda el área de Advisory sobre soluciones de IA y prevención de pérdida de datos.",
    ],
    tecnologias: ["Power BI", "Python", "Ingeniería de datos", "NIST CSF", "Privacidad", "Gobernanza de IA"],
  },
  {
    id: "datawalt", empresa: "Datawalt", cargo: "BI Consultant y Project Leader", inicio: "2023-12", fin: "2024-11",
    lugar: "Las Condes", modalidad: "Híbrido", industria: "Consumo masivo",
    logros: [
      "Liderazgo de proyectos de BI y transformación digital de punta a punta: alcance, recursos, plazos y relación con clientes.",
      "Punto principal de escalamiento para un socio estratégico de datos de consumo masivo.",
      "Arquitecturas, modelos de datos, procesos ETL/ELT y orquestaciones para entornos productivos y Big Data.",
    ],
    tecnologias: ["Power BI", "Python", "BigQuery", "Dagster", "Looker", "SQL"],
  },
  {
    id: "indep", empresa: "Consultoría independiente", corto: "Independiente", cargo: "Business Intelligence Developer", inicio: "2023-01", fin: "2024-01", aprox: true,
    lugar: "Remoto", modalidad: "Remoto", industria: "Varias",
    logros: [
      "Proyectos de BI liderados como especialista, desde el requerimiento hasta el diseño y la entrega.",
      "Mejoras en tiempos de carga, experiencia de usuario y aseguramiento de calidad.",
      "Capacitaciones técnicas y entregables pensados para que el cliente use y mantenga la solución.",
    ],
    tecnologias: ["Qlik Sense", "Power BI", "Python", "BigQuery", "Azure", "Microsoft Fabric", "SQL"],
  },
  {
    id: "growler", empresa: "Data Growler", cargo: "Práctica profesional, BI Consultant", inicio: "2022-12", fin: "2023-12",
    lugar: "Chile", modalidad: "Remoto", industria: "Varias",
    logros: [
      "Continuidad y cierre de proyectos de BI en curso, con entregas dentro de plazo.",
      "Producto analítico interno, desde la diagramación hasta la visualización, que después se convirtió en oferta comercial.",
      "Control de versiones, documentación y presentación periódica de avances ante la alta gerencia.",
    ],
    tecnologias: ["Power BI", "Qlik Sense", "DAX", "SQL", "Git"],
  },
];

export interface Proyecto {
  id: string;
  /** trayectoria.id, o null si no pertenece a una etapa. */
  etapa: string | null;
  tipo: string;
  industria: string;
  titulo: string;
  resumen: string;
  detalle: string[];
  tecnologias: string[];
  enlace?: string;
}

/** Trabajos destacados. Todos salen del CV, salvo la prueba técnica, ya publicada en GitHub. */
export const proyectos: Proyecto[] = [
  {
    id: "estandar", etapa: "soho", tipo: "Diseño de informes", industria: "Educación superior",
    titulo: "Estándar de diseño para más de 150 informes",
    resumen: "Refactorización de más de 150 informes Power BI con el primer estándar institucional de diseño.",
    detalle: [
      "Concepción y liderazgo técnico y de diseño, con respaldo de la alta dirección y adopción coordinada con áreas funcionales y TI.",
      "Guía maestra y kit de plantillas: una persona o un agente de IA construye paneles con el mismo estándar.",
      "Paneles clave rediseñados y reconectados a un datalake en AWS, con seguridad por filas.",
    ],
    tecnologias: ["Power BI", "PBIP / PBIR / TMDL", "Git"],
  },
  {
    id: "portal", etapa: "soho", tipo: "Producto web", industria: "Educación superior",
    titulo: "Portal de informes dentro de Microsoft Teams",
    resumen: "Catálogo de más de 150 informes con inicio de sesión Microsoft y asistente conversacional.",
    detalle: [
      "Portal integrado en Microsoft Teams con catálogo de más de 150 informes.",
      "Inicio de sesión Microsoft, asistente conversacional, guías de uso y videos tutoriales.",
    ],
    tecnologias: ["Node.js", "Power BI", "Microsoft Teams"],
  },
  {
    id: "cifras", etapa: "soho", tipo: "Producto web", industria: "Educación superior",
    titulo: "Sitio público de cifras institucionales",
    resumen: "Construido solo con datos oficiales del Servicio de Información de Educación Superior, con validación y auditoría automáticas.",
    detalle: [
      "Toda cifra sale de datos oficiales del Servicio de Información de Educación Superior (SIES).",
      "Validación y auditoría automáticas antes de publicar.",
    ],
    tecnologias: ["Python", "SQL"],
  },
  {
    id: "dynamis", etapa: "soho", tipo: "Producto web", industria: "Educación superior",
    titulo: "Dynamis: evaluación financiera de programas",
    resumen: "Cálculo por sede y consolidado, simulación y alertas sobre más de 130 reglas revisadas con la dirección.",
    detalle: [
      "Cálculo por sede y consolidado, simulación de escenarios y alertas.",
      "Parámetros con aprobación y salidas en Excel y PowerPoint.",
      "Más de 130 reglas de negocio revisadas con la dirección.",
    ],
    tecnologias: ["Python", "FastAPI", "SQL"],
  },
  {
    id: "apoluss", etapa: "soho", tipo: "Automatización", industria: "Educación superior",
    titulo: "ApolUSS: reportes oficiales sin armado a mano",
    resumen: "Arma y valida los reportes de matrícula para el SIES y el Consejo Nacional de Educación contra el manual oficial.",
    detalle: [
      "Arma y valida los reportes de matrícula contra el manual oficial.",
      "Registra cada corrección y se consulta con asistentes de IA.",
    ],
    tecnologias: ["Python", "SQL", "MCP", "IA agéntica"],
  },
  {
    id: "campanas", etapa: "ey", tipo: "Analítica", industria: "Banca",
    titulo: "Efectividad de campañas en servicios financieros",
    resumen: "Análisis pre y post campaña, segmentación y modelos de propensión para decidir dónde invertir.",
    detalle: [
      "Dashboards ejecutivos presentados cada mes ante la Subgerencia Comercial Digital.",
      "Segmentación y modelos de propensión para medir efectividad e identificar oportunidades.",
      "Datasets automáticos para Salesforce Marketing Cloud con Python, Athena, S3 y Step Functions.",
    ],
    tecnologias: ["Power BI", "AWS Athena", "Python", "Salesforce Marketing Cloud"],
  },
  {
    id: "ciber", etapa: "kpmg", tipo: "Gobernanza", industria: "Servicios profesionales",
    titulo: "Ciberseguridad, privacidad e IA responsable",
    resumen: "Evaluaciones IT/OT con NIST CSF 2.0, privacidad de datos y charlas de IA para toda el área de Advisory.",
    detalle: [
      "Evaluaciones de ciberseguridad IT/OT con NIST CSF 2.0.",
      "Privacidad de datos, preparación para la Ley 21.719, uso de IA y gobernanza.",
      "Charlas internas para toda el área de Advisory.",
    ],
    tecnologias: ["NIST CSF", "Privacidad", "Gobernanza de IA"],
  },
  {
    id: "prueba", etapa: null, tipo: "Diseño de informes", industria: "Varias",
    titulo: "Diagnóstico y corrección de un informe Power BI",
    resumen: "Tres errores corregidos (fecha relativa, DAX de año anterior y seguridad por filas) y una página rediseñada.",
    detalle: [
      "Filtro de fecha relativa, medida DAX de año anterior y seguridad por filas del rol de vendedores.",
      "Migración de una página a una nueva maqueta visual sobre un modelo semántico TMDL.",
    ],
    tecnologias: ["Power BI", "DAX", "Power Query", "TMDL"],
    enlace: "https://github.com/cmdevcl/prueba-tecnica-analista-datos-pbi",
  },
];

export const industrias: string[] = [
  "Minería", "Banca", "Medios de pago y servicios financieros", "Energía", "Consumo masivo",
  "Transporte y aerolíneas", "Educación superior", "Manufactura e industria", "Logística",
  "Construcción", "Servicios profesionales", "Servicios sociales",
];

export const areas: string[] = [
  "Alta Dirección", "Control de Gestión", "Análisis Institucional", "Gobierno de Datos", "Desarrollo", "TI",
  "Ciberseguridad", "GRC", "Operaciones", "Finanzas", "Marketing y Ventas", "Recursos Humanos", "People Analytics",
];

export const stack: { grupo: string; items: string[] }[] = [
  { grupo: "Microsoft", items: ["Power BI", "Power Apps", "Power Automate", "Microsoft Fabric", "Azure", "Data Factory", "Synapse", "SQL", "Data Lake"] },
  { grupo: "AWS", items: ["Athena", "S3", "Glue", "Iceberg", "Lambda", "Step Functions", "Lake Formation", "LF-Tags", "Redshift"] },
  { grupo: "Google Cloud", items: ["BigQuery", "Looker", "Looker Studio", "Cloud Storage", "Cloud SQL", "Cloud Functions", "Dataform"] },
  { grupo: "Lenguajes", items: ["Python", "SQL", "T-SQL", "SQLX", "KQL", "DAX", "M", "JavaScript", "HTML", "PowerShell", "Spark"] },
  { grupo: "Ingeniería y orquestación", items: ["Dagster", "MAGE.AI", "Prefect", "ETL/ELT", "Modelado dimensional", "Calidad de datos"] },
  { grupo: "Bases de datos", items: ["SQL Server", "PostgreSQL", "MySQL"] },
  { grupo: "Desarrollo web", items: ["Node.js", "Express", "FastAPI", "Next.js", "React"] },
  { grupo: "Versionado y entrega", items: ["Git", "GitHub", "Bitbucket", "PBIP", "PBIR", "TMDL", "Jira", "Notion"] },
  { grupo: "Analítica e IA", items: ["Minería de datos", "Estadística", "Clustering", "Modelos predictivos", "Agentes de IA", "Servidores MCP"] },
];

export const certificaciones: { emisor: string; items: string[] }[] = [
  { emisor: "Microsoft", items: ["Azure Data Fundamentals (DP-900)", "Fabric Data Engineer Associate (DP-700)"] },
  { emisor: "Databricks", items: ["Generative AI Fundamentals", "Generative AI Engineer Associate"] },
  { emisor: "Securiti", items: ["Securiti Fundamentals", "Securiti Advanced"] },
  { emisor: "Oracle", items: ["Oracle Cloud Infrastructure Foundations Associate"] },
];

export const educacion: { periodo: string; titulo: string; lugar?: string }[] = [
  { periodo: "2026 a la fecha", titulo: "Ingeniería Civil Industrial (en curso, online)", lugar: "Universidad San Sebastián" },
  { periodo: "2020 a 2023", titulo: "Ingeniería en Informática, especialización en Ciencia de Datos", lugar: "Duoc UC" },
  { periodo: "2016 a 2019", titulo: "Técnico en Administración de Empresas, mención Recursos Humanos" },
];

export const idiomas: { idioma: string; nivel: string }[] = [
  { idioma: "Español", nivel: "Nativo" },
  { idioma: "Inglés", nivel: "Lectura, escritura y comprensión auditiva avanzadas; conversación B1" },
];

export const habilidades: string[] = [
  "Arquitectura y diseño de soluciones",
  "Liderazgo técnico y gestión de proyectos",
  "Comunicación ejecutiva y relación con clientes",
  "Diseño visual y calidad de entregables",
  "Transferencia de conocimiento y formación",
  "Comprensión del negocio y pensamiento crítico",
  "Calidad y validación constante de datos",
  "Resolución de problemas bajo presión",
  "Trabajo en equipos multidisciplinarios",
  "Proactividad, investigación y mejora continua",
];
