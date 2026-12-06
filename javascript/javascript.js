// Credenciales permitidas
const usuariosAutorizados = {
    "ADESS": "SUMA1",
    "EVELI": "7878"
};

// Catálogos para Registro de Salida (ALMOVI20)
const catalogosMovimiento = {
    "TD": "SALIDA x TRANSFERENCIA DIRECTA",
    "SV": "SALIDA x VENTAS",
    "SC": "SALIDA x CONSUMO INTERNO"
};

const catalogosCentroCosto = {
    "3002": "VENTAS AMERICAS 1049",
    "3001": "TIENDA AMERICAS",
    "3005": "TALLER GNV"
};

const catalogosSolicitante = {
    "A20": "ENMANUEL",
    "A15": "FRANZ",
    "A01": "ADESS"
};

// Cotizaciones iniciales para Registro de Cotización Bimoneda - FT0094T
const listaCotizacionesHistorial = [
    { age: "0008", cot: "0000000227", fecha: "06/07/2026", cod: "41558894", nombre: "CELIS JIMENEZ, LUIS OMAR", pv: "001", mon: "MN", importe: "432.00", operad: "elvis", estado: "APROBADO" },
    { age: "0008", cot: "0000000264", fecha: "16/07/2026", cod: "20524382335", nombre: "IZA MOTORS PERU SAC", pv: "001", mon: "MN", importe: "47736.00", operad: "ELVIS", estado: "APROBADO" },
    { age: "0008", cot: "0000000273", fecha: "17/09/2026", cod: "20607903175", nombre: "KOREA AUTO PARTS E.I.R.L.", pv: "001", mon: "MN", importe: "325.00", operad: "ELVIS", estado: "APROBADO" },
    { age: "0009", cot: "0000002920", fecha: "10/10/2026", cod: "43817900", nombre: "BARRIOS CACERES ELVIS", pv: "001", mon: "MN", importe: "96.00", operad: "ELVIS", estado: "APROBADO" },
    { age: "0008", cot: "0000000293", fecha: "10/11/2026", cod: "20524382335", nombre: "IZA MOTORS PERU SAC", pv: "001", mon: "MN", importe: "730.00", operad: "ELVIS", estado: "APROBADO" },
    { age: "0011", cot: "0000002636", fecha: "03/09/2026", cod: "70037863", nombre: "MARIO ORDOÑEZ", pv: "001", mon: "MN", importe: "28806.00", operad: "JHONY", estado: "APROBADO" },
    { age: "0011", cot: "0000002687", fecha: "11/09/2026", cod: "41299452", nombre: "ROMUALDO YUPANQUI, LUIS ANTONIC", pv: "001", mon: "MN", importe: "186.00", operad: "JHONY", estado: "APROBADO" },
    { age: "0011", cot: "0000003216", fecha: "07/11/2026", cod: "000", nombre: "BANCO BBVA", pv: "001", mon: "MN", importe: "440.00", operad: "JHONY", estado: "APROBADO" },
    { age: "0011", cot: "0000003217", fecha: "07/11/2026", cod: "15586569", nombre: "ORO REYES DINO OCTAVIO", pv: "001", mon: "MN", importe: "678.00", operad: "JHONY", estado: "APROBADO" },
    { age: "0011", cot: "0000003234", fecha: "10/11/2026", cod: "00", nombre: "ACEROS DAYANA IMPORT", pv: "001", mon: "MN", importe: "90.00", operad: "JHONY", estado: "APROBADO" },
    { age: "0012", cot: "0000003058", fecha: "22/10/2026", cod: "20604384002", nombre: "INGENIEROS JM PP CONSTRUCTORA", pv: "001", mon: "MN", importe: "1363.00", operad: "erica", estado: "APROBADO" },
    { age: "0012", cot: "0000003166", fecha: "03/11/2026", cod: "43806382", nombre: "NIFLA COLQUE, JUAN", pv: "001", mon: "US", importe: "387.64", operad: "IQUIT", estado: "APROBADO" },
    { age: "0012", cot: "0000003348", fecha: "21/11/2026", cod: "20604384002", nombre: "INGENIEROS JM PP CONSTRUCTORA", pv: "001", mon: "MN", importe: "2033.00", operad: "IMRCA", estado: "FACTURAD" },
    { age: "0012", cot: "0000003350", fecha: "21/11/2026", cod: "20604384002", nombre: "INGENIEROS JM PP CONSTRUCTORA", pv: "001", mon: "US", importe: "524.00", operad: "IMRCA", estado: "FACTURAD" }
];

// Catálogo de Artículos: Aceites (AVA, VISTONY, SHELL, CASTROL, PRESTONE) + Filtros + Repuestos
const listaArticulosCatalogo = [
    {
        codigo: "AVA-20W50-GL",
        descripcion: "ACEITE MOTOR AVA PREMIUM 20W50 API SN GALON 4LT",
        und: "GLN", stock: 28, p1: 78, p2: 72, modelo: "GASOLINA / GNV", ubic: "L-001",
        sedes: { "0202": 28, "0201": 10, "0203": 8, "0301": 6, "0401": 7, "0701": 4, "1102": 3 }
    },
    {
        codigo: "AVA-15W40-GL",
        descripcion: "ACEITE MOTOR AVA DIESEL 15W40 API CI-4 GALON 4LT",
        und: "GLN", stock: 22, p1: 84, p2: 78, modelo: "DIESEL / CAMIONETA", ubic: "L-002",
        sedes: { "0202": 22, "0201": 8, "0203": 7, "0301": 5, "0401": 6, "0701": 3, "1102": 2 }
    },
    {
        codigo: "AVA-GNV-20W50",
        descripcion: "ACEITE MOTOR AVA GNV / GLP 20W50 GALON 4LT",
        und: "GLN", stock: 35, p1: 75, p2: 69, modelo: "CONVERSION GNV/GLP", ubic: "L-003",
        sedes: { "0202": 35, "0201": 14, "0203": 11, "0301": 8, "0401": 9, "0701": 5, "1102": 4 }
    },
    {
        codigo: "AVA-ATF-DEX3",
        descripcion: "ACEITE TRANSMISION HIDRAULICO AVA ATF DEXRON III 1LT",
        und: "UND", stock: 40, p1: 24, p2: 20, modelo: "CAJA / DIRECCION", ubic: "L-004",
        sedes: { "0202": 40, "0201": 15, "0203": 12, "0301": 9, "0401": 10, "0701": 6, "1102": 4 }
    },
    {
        codigo: "VIS-20W50-GL",
        descripcion: "ACEITE MOTOR VISTONY SUPER MULTIGRADO 20W50 GL 4LT",
        und: "GLN", stock: 32, p1: 82, p2: 76, modelo: "GASOLINA / GNV", ubic: "L-010",
        sedes: { "0202": 32, "0201": 12, "0203": 10, "0301": 7, "0401": 8, "0701": 5, "1102": 3 }
    },
    {
        codigo: "VIS-10W30-GL",
        descripcion: "ACEITE MOTOR VISTONY SINTETICO / SEMI 10W30 API SP GL",
        und: "GLN", stock: 24, p1: 105, p2: 96, modelo: "TOYOTA / HYUNDAI / KIA", ubic: "L-011",
        sedes: { "0202": 24, "0201": 9, "0203": 8, "0301": 6, "0401": 5, "0701": 4, "1102": 2 }
    },
    {
        codigo: "VIS-15W40-GL",
        descripcion: "ACEITE MOTOR VISTONY DIESEL EXTRA 15W40 CI-4 GL 4LT",
        und: "GLN", stock: 26, p1: 89, p2: 82, modelo: "HILUX / N400 / CARGO", ubic: "L-012",
        sedes: { "0202": 26, "0201": 10, "0203": 9, "0301": 6, "0401": 7, "0701": 4, "1102": 3 }
    },
    {
        codigo: "VIS-85W140-GL",
        descripcion: "ACEITE CAJA Y CORONA VISTONY GL-5 85W140 GALON",
        und: "GLN", stock: 18, p1: 95, p2: 88, modelo: "CORONA / DIFERENCIAL", ubic: "L-013",
        sedes: { "0202": 18, "0201": 6, "0203": 5, "0301": 4, "0401": 4, "0701": 2, "1102": 1 }
    },
    {
        codigo: "SHL-HX7-5W30",
        descripcion: "ACEITE MOTOR SHELL HELIX HX7 5W30 SINTETICO 4LT",
        und: "GLN", stock: 21, p1: 148, p2: 138, modelo: "MOTOR MODERNO", ubic: "L-020",
        sedes: { "0202": 21, "0201": 8, "0203": 6, "0301": 5, "0401": 6, "0701": 3, "1102": 2 }
    },
    {
        codigo: "SHL-HX5-20W50",
        descripcion: "ACEITE MOTOR SHELL HELIX HX5 20W50 GASOLINA/GNV 4LT",
        und: "GLN", stock: 30, p1: 112, p2: 104, modelo: "CHEVROLET / NISSAN / TOYOTA", ubic: "L-021",
        sedes: { "0202": 30, "0201": 11, "0203": 9, "0301": 7, "0401": 8, "0701": 4, "1102": 3 }
    },
    {
        codigo: "SHL-RIM-15W40",
        descripcion: "ACEITE MOTOR SHELL RIMULA R4 X 15W40 DIESEL GALON",
        und: "GLN", stock: 25, p1: 118, p2: 110, modelo: "DIESEL PESADO / PICKUP", ubic: "L-022",
        sedes: { "0202": 25, "0201": 9, "0203": 8, "0301": 5, "0401": 6, "0701": 3, "1102": 2 }
    },
    {
        codigo: "SHL-SPIRAX-80W90",
        descripcion: "ACEITE TRANSMISION SHELL SPIRAX S2 G 80W90 GL-4 1LT",
        und: "UND", stock: 29, p1: 36, p2: 32, modelo: "CAJA MECANICA", ubic: "L-023",
        sedes: { "0202": 29, "0201": 11, "0203": 7, "0301": 6, "0401": 5, "0701": 3, "1102": 2 }
    },
    {
        codigo: "CAS-GTX-20W50",
        descripcion: "ACEITE MOTOR CASTROL GTX 20W50 PROTECCION DOBLE 4LT",
        und: "GLN", stock: 19, p1: 122, p2: 112, modelo: "GASOLINA / GNV", ubic: "L-030",
        sedes: { "0202": 19, "0201": 7, "0203": 6, "0301": 4, "0401": 5, "0701": 2, "1102": 2 }
    },
    {
        codigo: "CAS-MAG-5W30",
        descripcion: "ACEITE MOTOR CASTROL MAGNATEC 5W30 SEMI/FULL 4LT",
        und: "GLN", stock: 16, p1: 156, p2: 145, modelo: "MULTI-MARCA MODERNO", ubic: "L-031",
        sedes: { "0202": 16, "0201": 6, "0203": 5, "0301": 4, "0401": 3, "0701": 2, "1102": 1 }
    },
    {
        codigo: "CAS-CRB-15W40",
        descripcion: "ACEITE MOTOR CASTROL CRB TURBO 15W40 DIESEL GALON",
        und: "GLN", stock: 20, p1: 115, p2: 106, modelo: "TURBO DIESEL", ubic: "L-032",
        sedes: { "0202": 20, "0201": 8, "0203": 6, "0301": 4, "0401": 5, "0701": 2, "1102": 1 }
    },
    {
        codigo: "PRE-RF-VERDE-GL",
        descripcion: "REFRIGERANTE ANTICONGELANTE PRESTONE VERDE 50/50 GL",
        und: "GLN", stock: 38, p1: 58, p2: 52, modelo: "RADIADOR / SISTEMA ENFRIAM.", ubic: "L-040",
        sedes: { "0202": 38, "0201": 14, "0203": 12, "0301": 9, "0401": 10, "0701": 6, "1102": 4 }
    },
    {
        codigo: "PRE-RF-ROJO-GL",
        descripcion: "REFRIGERANTE ANTICONGELANTE PRESTONE ROJO EXTENDED GL",
        und: "GLN", stock: 27, p1: 64, p2: 58, modelo: "TOYOTA / GM / VARIOS", ubic: "L-041",
        sedes: { "0202": 27, "0201": 10, "0203": 8, "0301": 6, "0401": 7, "0701": 4, "1102": 3 }
    },
    {
        codigo: "PRE-DOT3-355ML",
        descripcion: "LIQUIDO DE FRENOS PRESTONE DOT 3 HEAVY DUTY 355ML",
        und: "UND", stock: 45, p1: 19, p2: 16, modelo: "SISTEMA DE FRENOS", ubic: "L-042",
        sedes: { "0202": 45, "0201": 18, "0203": 14, "0301": 10, "0401": 12, "0701": 7, "1102": 5 }
    },
    {
        codigo: "PRE-DOT4-355ML",
        descripcion: "LIQUIDO DE FRENOS PRESTONE DOT 4 SINTETICO 355ML",
        und: "UND", stock: 31, p1: 24, p2: 20, modelo: "FRENOS CON ABS", ubic: "L-043",
        sedes: { "0202": 31, "0201": 12, "0203": 9, "0301": 7, "0401": 8, "0701": 5, "1102": 3 }
    },
    {
        codigo: "96985730",
        descripcion: "FILTRO DE ACEITE CHEVROLET N300 / N400 / SAIL",
        und: "UND", stock: 34, p1: 18, p2: 15, modelo: "CHEVROLET N300/N400", ubic: "F-012",
        sedes: { "0202": 34, "0201": 12, "0203": 15, "0301": 8, "0401": 10, "0701": 6, "1102": 4 }
    },
    {
        codigo: "90915-YZZE1",
        descripcion: "FILTRO DE ACEITE TOYOTA YARIS / COROLLA / ETIOS",
        und: "UND", stock: 48, p1: 22, p2: 19, modelo: "TOYOTA YARIS", ubic: "F-001",
        sedes: { "0202": 48, "0201": 18, "0203": 20, "0301": 14, "0401": 11, "0701": 9, "1102": 7 }
    },
    {
        codigo: "90915-YZZD2",
        descripcion: "FILTRO DE ACEITE TOYOTA HILUX 1KD / 2KD / HIACE",
        und: "UND", stock: 29, p1: 28, p2: 24, modelo: "TOYOTA HILUX", ubic: "F-002",
        sedes: { "0202": 29, "0201": 10, "0203": 12, "0301": 6, "0401": 8, "0701": 5, "1102": 3 }
    },
    {
        codigo: "26300-35503",
        descripcion: "FILTRO DE ACEITE HYUNDAI ACCENT / ELANTRA / KIA RIO",
        und: "UND", stock: 52, p1: 20, p2: 17, modelo: "HYUNDAI / KIA", ubic: "F-004",
        sedes: { "0202": 52, "0201": 22, "0203": 18, "0301": 12, "0401": 15, "0701": 8, "1102": 6 }
    },
    {
        codigo: "15208-65F0A",
        descripcion: "FILTRO DE ACEITE NISSAN SENTRA / VERSA / TIIDA / QASHQAI",
        und: "UND", stock: 31, p1: 21, p2: 18, modelo: "NISSAN VERSA/TIIDA", ubic: "F-006",
        sedes: { "0202": 31, "0201": 9, "0203": 14, "0301": 7, "0401": 6, "0701": 4, "1102": 5 }
    },
    {
        codigo: "96827723",
        descripcion: "FILTRO DE AIRE MOTOR CHEVROLET SAIL 1.4",
        und: "UND", stock: 26, p1: 25, p2: 22, modelo: "CHEVROLET SAIL", ubic: "A-101",
        sedes: { "0202": 26, "0201": 11, "0203": 9, "0301": 5, "0401": 7, "0701": 4, "1102": 2 }
    },
    {
        codigo: "90499589",
        descripcion: "FILTRO DE AIRE MOTOR CHEVROLET N300 / N400",
        und: "UND", stock: 33, p1: 26, p2: 23, modelo: "CHEVROLET N300/N400", ubic: "A-102",
        sedes: { "0202": 33, "0201": 14, "0203": 10, "0301": 8, "0401": 6, "0701": 5, "1102": 3 }
    },
    {
        codigo: "17801-21050",
        descripcion: "FILTRO DE AIRE MOTOR TOYOTA YARIS / RAV4 / COROLLA",
        und: "UND", stock: 37, p1: 30, p2: 26, modelo: "TOYOTA YARIS", ubic: "A-105",
        sedes: { "0202": 37, "0201": 16, "0203": 12, "0301": 9, "0401": 11, "0701": 6, "1102": 4 }
    },
    {
        codigo: "28113-1R100",
        descripcion: "FILTRO DE AIRE MOTOR HYUNDAI ACCENT / KIA RIO 1.4-1.6",
        und: "UND", stock: 28, p1: 28, p2: 24, modelo: "HYUNDAI ACCENT/RIO", ubic: "A-108",
        sedes: { "0202": 28, "0201": 12, "0203": 8, "0301": 7, "0401": 9, "0701": 3, "1102": 4 }
    },
    {
        codigo: "96335719",
        descripcion: "FILTRO DE COMBUSTIBLE GASOLINA CHEVROLET AVEO / SAIL / OPTRA",
        und: "UND", stock: 44, p1: 16, p2: 14, modelo: "CHEVROLET SAIL/AVEO", ubic: "C-201",
        sedes: { "0202": 44, "0201": 18, "0203": 15, "0301": 9, "0401": 11, "0701": 7, "1102": 5 }
    },
    {
        codigo: "23300-21010",
        descripcion: "FILTRO DE COMBUSTIBLE TOYOTA YARIS / COROLLA SUMERGIBLE",
        und: "UND", stock: 15, p1: 45, p2: 40, modelo: "TOYOTA YARIS", ubic: "C-204",
        sedes: { "0202": 15, "0201": 5, "0203": 6, "0301": 3, "0401": 4, "0701": 2, "1102": 1 }
    },
    {
        codigo: "97133-2E210",
        descripcion: "FILTRO DE CABINA A/C HYUNDAI TUCSON / ACCENT / KIA SPORTAGE",
        und: "UND", stock: 35, p1: 22, p2: 19, modelo: "HYUNDAI / KIA", ubic: "B-301",
        sedes: { "0202": 35, "0201": 13, "0203": 11, "0301": 8, "0401": 9, "0701": 5, "1102": 4 }
    },
    {
        codigo: "BUJ-BKR5EYA-11",
        descripcion: "BUJIA ENCENDIDO NGK BKR5EYA-11",
        und: "UND", stock: 64, p1: 16, p2: 13, modelo: "TOYOTA / HYUNDAI / KIA", ubic: "R-101",
        sedes: { "0202": 64, "0201": 24, "0203": 20, "0301": 16, "0401": 18, "0701": 10, "1102": 8 }
    },
    {
        codigo: "BUJ-BPR5EY-11",
        descripcion: "BUJIA ENCENDIDO NGK BPR5EY-11 GNV / GASOLINA",
        und: "UND", stock: 55, p1: 15, p2: 12, modelo: "NISSAN / CHEVROLET", ubic: "R-102",
        sedes: { "0202": 55, "0201": 20, "0203": 16, "0301": 12, "0401": 14, "0701": 8, "1102": 6 }
    },
    {
        codigo: "PST-D1212-YAR",
        descripcion: "PASTILLA DE FRENO DELANTERA TOYOTA YARIS / ETIOS (JGO)",
        und: "JGO", stock: 18, p1: 75, p2: 65, modelo: "TOYOTA YARIS", ubic: "R-201",
        sedes: { "0202": 18, "0201": 7, "0203": 6, "0301": 4, "0401": 5, "0701": 3, "1102": 2 }
    },
    {
        codigo: "PST-D1157-ACC",
        descripcion: "PASTILLA DE FRENO DELANTERA HYUNDAI ACCENT / KIA RIO (JGO)",
        und: "JGO", stock: 22, p1: 72, p2: 62, modelo: "HYUNDAI ACCENT / RIO", ubic: "R-202",
        sedes: { "0202": 22, "0201": 8, "0203": 7, "0301": 5, "0401": 6, "0701": 3, "1102": 2 }
    },
    {
        codigo: "PST-N300-DEL",
        descripcion: "PASTILLA DE FRENO DELANTERA CHEVROLET N300 / N400 (JGO)",
        und: "JGO", stock: 25, p1: 68, p2: 58, modelo: "CHEVROLET N300/N400", ubic: "R-203",
        sedes: { "0202": 25, "0201": 9, "0203": 8, "0301": 6, "0401": 7, "0701": 4, "1102": 2 }
    },
    {
        codigo: "DSC-FR-YARIS",
        descripcion: "DISCO DE FRENO DELANTERO VENTILADO TOYOTA YARIS (UND)",
        und: "UND", stock: 14, p1: 115, p2: 100, modelo: "TOYOTA YARIS", ubic: "R-210",
        sedes: { "0202": 14, "0201": 5, "0203": 4, "0301": 3, "0401": 3, "0701": 2, "1102": 1 }
    },
    {
        codigo: "FAJ-6PK1880",
        descripcion: "FAJA ALTERNADOR / DISTRIBUCION 6PK1880 POLY-V",
        und: "UND", stock: 20, p1: 42, p2: 36, modelo: "VARIOS MOTOR", ubic: "R-301",
        sedes: { "0202": 20, "0201": 8, "0203": 6, "0301": 4, "0401": 5, "0701": 3, "1102": 2 }
    },
    {
        codigo: "FAJ-4PK845",
        descripcion: "FAJA ALTERNADOR / DIRECCION 4PK845 CHEVROLET / HYUNDAI",
        und: "UND", stock: 24, p1: 28, p2: 24, modelo: "SAIL / ACCENT", ubic: "R-302",
        sedes: { "0202": 24, "0201": 9, "0203": 7, "0301": 5, "0401": 6, "0701": 3, "1102": 2 }
    },
    {
        codigo: "BMP-AG-N300",
        descripcion: "BOMBA DE AGUA COMPLETA CON EMPAQUE CHEVROLET N300 / N400",
        und: "UND", stock: 12, p1: 135, p2: 120, modelo: "CHEVROLET N300/N400", ubic: "R-401",
        sedes: { "0202": 12, "0201": 4, "0203": 4, "0301": 2, "0401": 3, "0701": 2, "1102": 1 }
    },
    {
        codigo: "ROT-INF-YARIS",
        descripcion: "ROTULA DE SUSPENSION INFERIOR TOYOTA YARIS / COROLLA",
        und: "UND", stock: 19, p1: 54, p2: 46, modelo: "TOYOTA YARIS", ubic: "R-501",
        sedes: { "0202": 19, "0201": 7, "0203": 6, "0301": 4, "0401": 5, "0701": 2, "1102": 2 }
    },
    {
        codigo: "TER-DIR-SAIL",
        descripcion: "TERMINAL DE DIRECCION CHEVROLET SAIL / AVEO",
        und: "UND", stock: 21, p1: 48, p2: 42, modelo: "CHEVROLET SAIL", ubic: "R-502",
        sedes: { "0202": 21, "0201": 8, "0203": 6, "0301": 5, "0401": 5, "0701": 3, "1102": 2 }
    },
    {
        codigo: "ROD-RUEDA-35",
        descripcion: "RODAJE DE RUEDA DELANTERO / POSTERIOR SELLADO",
        und: "UND", stock: 17, p1: 66, p2: 58, modelo: "VARIOS AUTO", ubic: "R-510",
        sedes: { "0202": 17, "0201": 6, "0203": 5, "0301": 4, "0401": 4, "0701": 2, "1102": 1 }
    },
    {
        codigo: "SEN-OXI-4C",
        descripcion: "SENSOR DE OXIGENO / SONDA LAMBDA 4 CABLES UNIVERSAL",
        und: "UND", stock: 15, p1: 110, p2: 95, modelo: "GASOLINA / GNV", ubic: "R-601",
        sedes: { "0202": 15, "0201": 6, "0203": 4, "0301": 3, "0401": 4, "0701": 2, "1102": 1 }
    },
    {
        codigo: "23888198",
        descripcion: "CILINDRO MAESTRO FRENO CHEVROLET N400",
        und: "UND", stock: 8, p1: 95, p2: 85, modelo: "N400", ubic: "R-220",
        sedes: { "0202": 8, "0201": 3, "0203": 2, "0301": 1, "0401": 2, "0701": 1, "1102": 0 }
    },
    {
        codigo: "9025243",
        descripcion: "TUBERIA PCV CHEVROLET SAIL",
        und: "UND", stock: 14, p1: 40, p2: 35, modelo: "SAIL CHEVROLET", ubic: "R-410",
        sedes: { "0202": 14, "0201": 5, "0203": 4, "0301": 3, "0401": 3, "0701": 2, "1102": 1 }
    },
    {
        codigo: "A.600",
        descripcion: "ABRAZADERA S/FIN 1 1/2",
        und: "UND", stock: 23, p1: 2.5, p2: 2, modelo: "VARIOS", ubic: "P-001",
        sedes: { "0202": 23, "0201": 10, "0203": 8, "0301": 5, "0401": 6, "0701": 3, "1102": 2 }
    }
];

const nombresSedesEmpresa = [
    { cod: "0202", nombre: "0202 - ALMACEN GENERAL * 1 AMERICAS" },
    { cod: "0201", nombre: "0201 - TIENDA AMERICAS" },
    { cod: "0203", nombre: "0203 - ALMACEN GENERAL * 2" },
    { cod: "0301", nombre: "0301 - ALMACEN - TIENDA OVALO" },
    { cod: "0401", nombre: "0401 - ALMACEN - TIENDA CONO NORTE" },
    { cod: "0701", nombre: "0701 - ALMACEN 0801 PARINACOCHAS" },
    { cod: "1102", nombre: "1102 - ALMACEN VENTANILLA" }
];

let inputCodigoActivo = null;
let contextoDestinoArticulo = 'salida';
let articuloSeleccionadoActual = listaArticulosCatalogo[0];

// ================= UTILIDADES DE INTERFAZ =================
function formatearFecha(fechaIso) {
    if (!fechaIso || !fechaIso.includes('-')) return '21/11/2026';
    const [yyyy, mm, dd] = fechaIso.split('-');
    return `${dd}/${mm}/${yyyy}`;
}

function marcarBotonMenu(btnElement) {
    document.querySelectorAll('.menu-btn').forEach(b => b.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
}

function cerrarModuloActivo() {
    document.querySelectorAll('.module-section').forEach(sec => sec.classList.remove('active'));
}

function activarVistaModulo(moduloId) {
    cerrarModuloActivo();
    const target = document.getElementById(`mod-${moduloId}`);
    if (target) target.classList.add('active');
}

function cerrarModalAlsele() {
    const modal = document.getElementById('alsele-modal');
    if (modal) modal.classList.remove('open');
}

function cerrarModalStockSedes() {
    const modal = document.getElementById('modal-stock-sedes');
    if (modal) modal.classList.remove('open');
}

function cerrarModalArticulos() {
    const modal = document.getElementById('modal-articulos');
    if (modal) modal.classList.remove('open');
}

function cerrarTodasLasVentanasClasicas() {
    ['win-almovi20', 'win-detalles-salida', 'win-cotizacion-lista', 'win-cotizacion-creacion'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('open');
    });
}

function sincronizarAlmacenPrincipal() {
    const sel = document.getElementById('alsele-almacen');
    const lbl = document.getElementById('header-almacen');
    if (sel && lbl) {
        lbl.textContent = sel.value || '0202 - ALMACEN GENERAL * 1 AMERICAS';
    }
}

function actualizarCabeceraAlmacenFecha() {
    sincronizarAlmacenPrincipal();
    const fechaInput = document.getElementById('alsele-fecha');
    const lblFecha = document.getElementById('header-fecha');
    if (fechaInput && lblFecha) {
        lblFecha.textContent = formatearFecha(fechaInput.value);
    }
}

function actualizarResumenUtilitarios() {
    const totalArt = document.getElementById('uti-total-art');
    if (totalArt) totalArt.value = String(listaArticulosCatalogo.length);
}

// ================= 1. LOGIN =================
const loginFormEl = document.getElementById('login-form');
if (loginFormEl) {
    loginFormEl.addEventListener('submit', function(e) {
        e.preventDefault();

        const userInput = document.getElementById('username');
        const passInput = document.getElementById('password');
        const statusBox = document.getElementById('login-status');
        const btnLogin = document.getElementById('btn-login');

        const usuarioIngresado = userInput.value.trim().toUpperCase();
        const claveIngresada = passInput.value;

        if (usuariosAutorizados[usuarioIngresado] && usuariosAutorizados[usuarioIngresado] === claveIngresada) {
            statusBox.classList.remove('error');
            statusBox.innerHTML = `<span class="spinner"></span><span>Usuario: ${usuarioIngresado} — Cargando sistema...</span>`;
            btnLogin.disabled = true;

            setTimeout(() => {
                const statusUserEl = document.getElementById('status-user');
                if (statusUserEl) statusUserEl.textContent = usuarioIngresado;
                const cotUsuario = document.getElementById('cot-usuario');
                if (cotUsuario) cotUsuario.value = usuarioIngresado;
                const loginScreen = document.getElementById('login-screen');
                const appScreen = document.getElementById('app-screen');
                if (loginScreen) loginScreen.style.display = 'none';
                if (appScreen) appScreen.style.display = 'flex';
                cerrarTodosLosDropdowns();
                cerrarModuloActivo();
                sincronizarAlmacenPrincipal();
                actualizarCabeceraAlmacenFecha();
                actualizarResumenUtilitarios();
                btnLogin.disabled = false;
                statusBox.innerHTML = '';
                userInput.value = '';
                passInput.value = '';
            }, 1200);
        } else {
            statusBox.classList.add('error');
            statusBox.innerHTML = 'Usuario o contraseña incorrectos.';
        }
    });
}

// ================= 2. MENÚS DESPLEGABLES =================
function toggleDropdownMenu(menuId, btnElement) {
    const dropdown = document.getElementById(menuId);
    if (!dropdown) return;
    const yaAbierto = dropdown.classList.contains('open');

    cerrarTodosLosDropdowns();

    if (!yaAbierto) {
        marcarBotonMenu(btnElement);
        dropdown.classList.add('open');
    }
}

function toggleSubmenuSecundario(idSubmenu, event) {
    if (event) event.stopPropagation();
    document.querySelectorAll('.flyout-submenu').forEach(sub => {
        if (sub.id !== idSubmenu) {
            sub.classList.remove('open');
        }
    });
    const sub = document.getElementById(idSubmenu);
    if (sub) sub.classList.toggle('open');
}

function cerrarTodosLosDropdowns() {
    document.querySelectorAll('.dropdown-erp').forEach(d => d.classList.remove('open'));
    document.querySelectorAll('.flyout-submenu').forEach(sub => sub.classList.remove('open'));
}

function abrirModalAlseleDesdeMenu() {
    cerrarTodosLosDropdowns();
    sincronizarAlmacenPrincipal();
    const modal = document.getElementById('alsele-modal');
    if (modal) modal.classList.add('open');
}

function abrirModuloDesdeSubmenu(moduloId, subtitulo) {
    cerrarTodosLosDropdowns();
    cerrarModalAlsele();
    activarVistaModulo(moduloId);
    if (moduloId === 'facturacion' && subtitulo) {
        const el = document.getElementById('titulo-modulo-facturacion');
        if (el) el.textContent = `Facturación — ${subtitulo}`;
    } else if (moduloId === 'logistica' && subtitulo) {
        const el = document.getElementById('titulo-modulo-logistica');
        if (el) el.textContent = `Logística — ${subtitulo}`;
    } else if (moduloId === 'contabilidad' && subtitulo) {
        const el = document.getElementById('titulo-modulo-contabilidad');
        if (el) el.textContent = `Asientos Contables — ${subtitulo}`;
    }
}

// ================= 3. PASO 1 ALMACÉN: ALMOVI20 =================
function abrirVentanaSalidaAlmovi20() {
    cerrarTodosLosDropdowns();
    cerrarModuloActivo();
    cerrarTodasLasVentanasClasicas();

    const almacenEl = document.getElementById('alsele-almacen');
    const almacenTexto = almacenEl ? almacenEl.value : '0202 - ALMACEN GENERAL * 1 AMERICAS';
    const partesAlmacen = almacenTexto.split(' - ');
    const descAlmacen = partesAlmacen.slice(1).join(' - ').trim() || 'ALMACEN GENERAL * 1 AMERICAS';

    const fechaEl = document.getElementById('alsele-fecha');
    const fechaIso = (fechaEl && fechaEl.value) ? fechaEl.value : '2026-11-21';
    const fechaFormateada = formatearFecha(fechaIso);

    const codAlm = document.getElementById('sal-cod-almacen');
    const descAlm = document.getElementById('sal-desc-almacen');
    const fechaDoc = document.getElementById('sal-fecha-doc');
    if (codAlm) codAlm.value = 'S';
    if (descAlm) descAlm.textContent = descAlmacen;
    if (fechaDoc) fechaDoc.value = fechaFormateada;

    const win = document.getElementById('win-almovi20');
    if (win) win.classList.add('open');
    const codMov = document.getElementById('sal-cod-mov');
    if (codMov) codMov.focus();
}

function cerrarVentanaSalidaAlmovi20() {
    cerrarModalStockSedes();
    cerrarModalArticulos();
    cerrarDetallesSalida();
    const win = document.getElementById('win-almovi20');
    if (win) win.classList.remove('open');
}

function actualizarDescMovimiento() {
    const codEl = document.getElementById('sal-cod-mov');
    const descEl = document.getElementById('sal-desc-mov');
    if (codEl && descEl) {
        const cod = codEl.value.trim().toUpperCase();
        descEl.textContent = catalogosMovimiento[cod] || '';
    }
}

function actualizarDescCentroCosto() {
    const ccEl = document.getElementById('sal-centro-costo');
    const descEl = document.getElementById('sal-desc-cc');
    if (ccEl && descEl) {
        const cc = ccEl.value.trim();
        descEl.textContent = catalogosCentroCosto[cc] || '';
    }
}

function actualizarDescSolicitante() {
    const solEl = document.getElementById('sal-solicitante');
    const descEl = document.getElementById('sal-desc-solicitante');
    if (solEl && descEl) {
        const sol = solEl.value.trim().toUpperCase();
        descEl.textContent = catalogosSolicitante[sol] || '';
    }
}

function saltarConEnter(event, nextId) {
    if (event.key === 'Enter') {
        event.preventDefault();
        const nextEl = document.getElementById(nextId);
        if (nextEl) nextEl.focus();
    }
}

function abrirDetalleConEnter(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        abrirDetallesSalida();
    }
}

function sincronizarMonedaSalida() {
    const monSel = document.getElementById('sal-moneda-select');
    const monCod = document.getElementById('sal-moneda-cod');
    if (monSel && monCod) {
        monCod.value = monSel.value;
    }
}

// ================= 4. PASO 2 ALMACÉN: DETALLES SALIDA =================
function abrirDetallesSalida() {
    const codMovEl = document.getElementById('sal-cod-mov');
    const codMov = (codMovEl ? codMovEl.value.trim().toUpperCase() : '') || 'TD';
    const descMov = catalogosMovimiento[codMov] || 'SALIDA x TRANSFERENCIA DIRECTA';
    const numDocEl = document.getElementById('sal-num-doc');
    const numDoc = numDocEl ? numDocEl.value.trim() : '';
    const fechaDocEl = document.getElementById('sal-fecha-doc');
    const fechaDoc = fechaDocEl ? fechaDocEl.value : '21/11/2026';
    const ccEl = document.getElementById('sal-centro-costo');
    const cc = (ccEl ? ccEl.value.trim() : '') || '3002';

    const detMov = document.getElementById('det-cod-mov');
    const detDescMov = document.getElementById('det-desc-mov');
    const detNumDoc = document.getElementById('det-num-doc');
    const detFechaDoc = document.getElementById('det-fecha-doc');
    if (detMov) detMov.value = codMov;
    if (detDescMov) detDescMov.textContent = descMov;
    if (detNumDoc) detNumDoc.value = numDoc;
    if (detFechaDoc) detFechaDoc.value = fechaDoc;

    document.querySelectorAll('.det-cc').forEach(inp => {
        if (!inp.value) inp.value = cc;
    });

    const win = document.getElementById('win-detalles-salida');
    if (win) win.classList.add('open');

    const primerCodigo = document.getElementById('det-codigo-activo');
    if (primerCodigo) primerCodigo.focus();
}

function cerrarDetallesSalida() {
    cerrarModalStockSedes();
    cerrarModalArticulos();
    const win = document.getElementById('win-detalles-salida');
    if (win) win.classList.remove('open');
}

function agregarFilaSalidaConEnter(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        recalcularTotalesDetalle();
        const tbody = document.getElementById('det-tbody');
        if (!tbody) return;
        const ccEl = document.getElementById('sal-centro-costo');
        const ccActual = (ccEl ? ccEl.value.trim() : '') || '3002';
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><input type="text" class="det-cell-input text-upper" placeholder="Alt+F1" onkeydown="manejarTeclasCodigoArticulo(event, this, 'salida')" ondblclick="abrirModalArticulos(this, 'salida')"></td>
            <td><input type="text" class="det-cell-input det-desc" readonly></td>
            <td><input type="text" class="det-cell-input det-und text-center" readonly></td>
            <td><input type="text" class="det-cell-input det-cc" value="${ccActual}"></td>
            <td><input type="text" class="det-cell-input det-serie"></td>
            <td><input type="number" class="det-cell-input det-cant text-right" min="0" value="" oninput="recalcularTotalesDetalle()" onkeydown="agregarFilaSalidaConEnter(event)"></td>
        `;
        tbody.appendChild(tr);
        const firstInput = tr.querySelector('input');
        if (firstInput) firstInput.focus();
    }
}

function recalcularTotalesDetalle() {
    let totalUnid = 0;
    let totalBruto = 0;

    document.querySelectorAll('#det-tbody tr').forEach(tr => {
        const cantEl = tr.querySelector('.det-cant');
        const cant = cantEl ? (parseFloat(cantEl.value) || 0) : 0;
        const precio = parseFloat(tr.dataset.precio) || 0;
        totalUnid += cant;
        totalBruto += cant * precio;
    });

    const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
    };
    setVal('det-total-unid', totalUnid);
    setVal('det-total-bruto', totalBruto.toFixed(2));
    setVal('det-total-dscto', '0.00');
    setVal('det-total-neto', totalBruto.toFixed(2));
}

function grabarTransferenciaDirecta() {
    const detMov = document.getElementById('det-cod-mov');
    const codMov = detMov ? detMov.value : 'TD';
    const almRef = document.getElementById('sal-almacen-ref');
    const almacenRef = (almRef && almRef.value) ? almRef.value : '0201 - TIENDA AMERICAS';
    const totUnidEl = document.getElementById('det-total-unid');
    const totalUnid = totUnidEl ? totUnidEl.value : '0';
    cerrarVentanaSalidaAlmovi20();
    activarVistaModulo('logistica');
    const estadoLog = document.getElementById('logistica-estado');
    if (estadoLog) {
        estadoLog.textContent = `Salida (${codMov}) registrada hacia ${almacenRef} — Total Unidades: ${totalUnid}.`;
    }
}

// ================= 5. COTIZACIÓN BIMONEDA =================
function abrirVentanaCotizacionBimoneda() {
    cerrarTodosLosDropdowns();
    cerrarModuloActivo();
    cerrarTodasLasVentanasClasicas();

    renderizarListaCotizaciones(listaCotizacionesHistorial);
    const win = document.getElementById('win-cotizacion-lista');
    if (win) win.classList.add('open');
}

function cerrarVentanaCotizacionLista() {
    cerrarVentanaCotizacionCreacion();
    const win = document.getElementById('win-cotizacion-lista');
    if (win) win.classList.remove('open');
}

function renderizarListaCotizaciones(lista) {
    const tbody = document.getElementById('cotizaciones-lista-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    lista.forEach((item, idx) => {
        const tr = document.createElement('tr');
        if (idx === lista.length - 1) tr.classList.add('selected');
        tr.innerHTML = `
            <td>${item.age}</td>
            <td>${item.cot}</td>
            <td>${item.fecha}</td>
            <td>${item.cod}</td>
            <td>${item.nombre}</td>
            <td>${item.pv}</td>
            <td>${item.mon}</td>
            <td class="text-right">${item.importe}</td>
            <td>${item.operad}</td>
            <td>${item.estado}</td>
        `;
        tr.onclick = () => {
            tbody.querySelectorAll('tr').forEach(r => r.classList.remove('selected'));
            tr.classList.add('selected');
        };
        tbody.appendChild(tr);
    });
}

function seleccionarFilaCotizacion(direccion) {
    const filas = Array.from(document.querySelectorAll('#cotizaciones-lista-tbody tr'));
    if (filas.length === 0) return;

    let idxActual = filas.findIndex(r => r.classList.contains('selected'));
    if (idxActual === -1) idxActual = 0;

    let nuevoIdx = idxActual;
    if (direccion === 'primero') nuevoIdx = 0;
    else if (direccion === 'anterior') nuevoIdx = Math.max(0, idxActual - 1);
    else if (direccion === 'siguiente') nuevoIdx = Math.min(filas.length - 1, idxActual + 1);
    else if (direccion === 'ultimo') nuevoIdx = filas.length - 1;

    filas.forEach(r => r.classList.remove('selected'));
    filas[nuevoIdx].classList.add('selected');
    filas[nuevoIdx].scrollIntoView({ block: 'nearest' });
}

function eliminarCotizacionSeleccionada() {
    const filas = Array.from(document.querySelectorAll('#cotizaciones-lista-tbody tr'));
    const idx = filas.findIndex(r => r.classList.contains('selected'));
    if (idx !== -1 && listaCotizacionesHistorial.length > 1) {
        listaCotizacionesHistorial.splice(idx, 1);
        renderizarListaCotizaciones(listaCotizacionesHistorial);
    }
}

function toggleBarraBusquedaCotizacion() {
    const bar = document.getElementById('cot-filtro-rapido-bar');
    if (!bar) return;
    bar.classList.toggle('open');
    if (bar.classList.contains('open')) {
        const input = document.getElementById('cot-filtro-texto');
        if (input) input.focus();
    }
}

function filtrarCotizacionesEnVivo() {
    const input = document.getElementById('cot-filtro-texto');
    const filtro = input ? input.value.trim().toUpperCase() : '';
    if (!filtro) {
        renderizarListaCotizaciones(listaCotizacionesHistorial);
        return;
    }
    const filtrados = listaCotizacionesHistorial.filter(c =>
        c.nombre.toUpperCase().includes(filtro) ||
        c.cot.includes(filtro) ||
        c.cod.includes(filtro)
    );
    renderizarListaCotizaciones(filtrados);
}

function limpiarFiltroCotizaciones() {
    const input = document.getElementById('cot-filtro-texto');
    if (input) input.value = '';
    renderizarListaCotizaciones(listaCotizacionesHistorial);
}

function abrirVentanaCotizacionCreacion() {
    cerrarModalArticulos();

    const almacenEl = document.getElementById('alsele-almacen');
    const almacenTexto = almacenEl ? almacenEl.value : '0202 - ALMACEN GENERAL * 1 AMERICAS';
    const partesAlmacen = almacenTexto.split(' - ');
    const codAlmacen = partesAlmacen[0].trim() || '0202';
    const descAlmacen = partesAlmacen.slice(1).join(' - ').trim() || 'ALMACEN GENERAL * 1 AMERICAS';

    const fechaEl = document.getElementById('alsele-fecha');
    const fechaIso = (fechaEl && fechaEl.value) ? fechaEl.value : '2026-11-21';
    const fechaFormateada = formatearFecha(fechaIso);
    const userEl = document.getElementById('status-user');
    const usuarioActual = (userEl && userEl.textContent) ? userEl.textContent : 'ADESS';

    const siguienteNum = String(351 + listaCotizacionesHistorial.length).padStart(10, '0');

    const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
    };

    setVal('cot-almacen-cod', codAlmacen);
    setVal('cot-almacen-desc', descAlmacen);
    setVal('cot-numero', siguienteNum);
    setVal('cot-fecha', fechaFormateada);
    setVal('cot-usuario', usuarioActual);

    const win = document.getElementById('win-cotizacion-creacion');
    if (win) win.classList.add('open');
}

function cerrarVentanaCotizacionCreacion() {
    cerrarModalArticulos();
    const win = document.getElementById('win-cotizacion-creacion');
    if (win) win.classList.remove('open');
}

// ================= 6. MODO LOCAL SIN DEPENDENCIA DE BACKEND =================
function buscarArticuloLocal(codigoBuscado) {
    const limpio = (codigoBuscado || '').trim().toUpperCase();
    if (!limpio) return null;
    return (
        listaArticulosCatalogo.find(a => a.codigo.toUpperCase() === limpio) ||
        listaArticulosCatalogo.find(
            a =>
                a.codigo.toUpperCase().includes(limpio) ||
                a.descripcion.toUpperCase().includes(limpio)
        ) ||
        null
    );
}

function completarFilaArticuloLocal(inputEl, articulo) {
    if (!inputEl || !articulo) return;
    inputEl.value = articulo.codigo;
    articuloSeleccionadoActual = articulo;

    const tr = inputEl.closest('tr');
    if (tr) {
        tr.dataset.precio = String(articulo.p1 || 0);
        const descInput = tr.querySelector('.det-desc');
        const undInput = tr.querySelector('.det-und');
        const cantInput = tr.querySelector('.det-cant');
        if (descInput) descInput.value = articulo.descripcion;
        if (undInput) undInput.value = articulo.und;
        if (cantInput && !cantInput.value) cantInput.value = '1';
        recalcularTotalesDetalle();
    }
}

function manejarTeclasCodigoArticulo(event, inputEl, contexto = 'salida') {
    const targetInput = inputEl || (event && event.target);
    if (!event || !targetInput) return;

    inputCodigoActivo = targetInput;
    contextoDestinoArticulo = contexto;

    if (event.altKey && event.key === 'F1') {
        event.preventDefault();
        if (typeof abrirModalArticulos === 'function') {
            abrirModalArticulos(targetInput, contexto);
        }
        return;
    }

    if (event.key === 'Enter' || event.key === 'Tab') {
        const codigo = (targetInput.value || '').trim();
        if (!codigo) return;

        const art = buscarArticuloLocal(codigo);
        if (art) {
            if (event.key === 'Enter') event.preventDefault();
            completarFilaArticuloLocal(targetInput, art);
            const tr = targetInput.closest('tr');
            const cantInput = tr ? tr.querySelector('.det-cant') : null;
            if (cantInput && event.key === 'Enter') {
                cantInput.focus();
                cantInput.select();
            }
        }
    }
}

function cambiarModulo(moduloId, subtitulo = '') {
    cerrarTodosLosDropdowns();
    cerrarTodasLasVentanasClasicas();
    cerrarModalAlsele();
    cerrarModalStockSedes();
    cerrarModalArticulos();
    activarVistaModulo(moduloId);

    if (subtitulo) {
        const mapaTitulos = {
            facturacion: 'titulo-modulo-facturacion',
            logistica: 'titulo-modulo-logistica',
            contabilidad: 'titulo-modulo-contabilidad'
        };
        const el = document.getElementById(mapaTitulos[moduloId]);
        if (el) el.textContent = subtitulo;
    }
}

function consultarDisponibilidadSedesLocal(filtro = '') {
    const q = (filtro || '').trim().toUpperCase();
    return listaArticulosCatalogo
        .filter(a => !q || a.codigo.toUpperCase().includes(q) || a.descripcion.toUpperCase().includes(q))
        .map(a => ({
            codigo: a.codigo,
            descripcion: a.descripcion,
            stock_total: a.stock,
            sedes: a.sedes || {}
        }));
}

function iniciarModoLocal() {
    articuloSeleccionadoActual = listaArticulosCatalogo[0] || null;
    actualizarResumenUtilitarios();
}

// Exponer funciones en window para eventos inline del HTML
window.cambiarModulo = cambiarModulo;
window.manejarTeclasCodigoArticulo = manejarTeclasCodigoArticulo;
window.toggleDropdownMenu = toggleDropdownMenu;
window.toggleSubmenuSecundario = toggleSubmenuSecundario;
window.cerrarTodosLosDropdowns = cerrarTodosLosDropdowns;
window.abrirModalAlseleDesdeMenu = abrirModalAlseleDesdeMenu;
window.abrirModuloDesdeSubmenu = abrirModuloDesdeSubmenu;
window.cerrarModalAlsele = cerrarModalAlsele;
window.cerrarModalStockSedes = cerrarModalStockSedes;
window.cerrarModalArticulos = cerrarModalArticulos;
window.actualizarCabeceraAlmacenFecha = actualizarCabeceraAlmacenFecha;
window.abrirVentanaSalidaAlmovi20 = abrirVentanaSalidaAlmovi20;
window.cerrarVentanaSalidaAlmovi20 = cerrarVentanaSalidaAlmovi20;
window.actualizarDescMovimiento = actualizarDescMovimiento;
window.actualizarDescCentroCosto = actualizarDescCentroCosto;
window.actualizarDescSolicitante = actualizarDescSolicitante;
window.saltarConEnter = saltarConEnter;
window.abrirDetalleConEnter = abrirDetalleConEnter;
window.sincronizarMonedaSalida = sincronizarMonedaSalida;
window.abrirDetallesSalida = abrirDetallesSalida;
window.cerrarDetallesSalida = cerrarDetallesSalida;
window.agregarFilaSalidaConEnter = agregarFilaSalidaConEnter;
window.recalcularTotalesDetalle = recalcularTotalesDetalle;
window.grabarTransferenciaDirecta = grabarTransferenciaDirecta;
window.abrirVentanaCotizacionBimoneda = abrirVentanaCotizacionBimoneda;
window.cerrarVentanaCotizacionLista = cerrarVentanaCotizacionLista;
window.seleccionarFilaCotizacion = seleccionarFilaCotizacion;
window.eliminarCotizacionSeleccionada = eliminarCotizacionSeleccionada;
window.toggleBarraBusquedaCotizacion = toggleBarraBusquedaCotizacion;
window.filtrarCotizacionesEnVivo = filtrarCotizacionesEnVivo;
window.limpiarFiltroCotizaciones = limpiarFiltroCotizaciones;
window.abrirVentanaCotizacionCreacion = abrirVentanaCotizacionCreacion;
window.cerrarVentanaCotizacionCreacion = cerrarVentanaCotizacionCreacion;
window.consultarDisponibilidadSedesLocal = consultarDisponibilidadSedesLocal;

window.addEventListener('DOMContentLoaded', iniciarModoLocal);