// ===============================================================
//  CATÁLOGO DE APPS DE SEMPER ANIMO STUDIOS
//  Para agregar una app nueva: copia un bloque { ... }, pégalo
//  donde quieras que aparezca y cambia sus datos. Nada más.
//
//  tipo:     "juego" o "app"  (decide en qué sección aparece)
//  estado:   "disponible"   → botón para descargar en la App Store
//            "proximamente" → aparece en "Próximamente", sin enlace
//  appStore: https://apps.apple.com/app/id1234567890
//  icono:    imagen cuadrada (256×256) dentro de iconos/.
//            Si falta, se muestra un cuadro de color con la inicial.
//  color:    color del cuadro de respaldo (mientras no haya ícono).
// ===============================================================

const ESTUDIO = {
  // Página de desarrollador en la App Store (muestra todas tus apps).
  paginaDesarrollador: "",
  correo: "hello@semperanimostudios.com",
  redes: [
     { nombre: "TikTok",    url: "https://www.tiktok.com/@rsk8sp" },
     { nombre: "Instagram", url: "https://www.instagram.com/semperanimostudios" },
     { nombre: "X",         url: "https://x.com/SemperAnimo" },
     { nombre: "Facebook",  url: "https://www.facebook.com/SemperAnimoStudios" },
  ],
};

const APPS = [
  {
    nombre: "¿Qué tienes?",
    tipo: "app",
    descripcion: "Lee la cara de tu pareja y le saca su carta de lotería. Pronóstico de pareja y juegos para la fiesta.",
    descripcionEn: "The face game for couples.",
    precio: "Gratis · compras en la app",
    icono: "iconos/quetienes.png",
    color: "#D7263D",
    estado: "disponible",
    //appStore: "https://apps.apple.com/app/id1320714948",
    sitio: "https://semperanimo.github.io/QueTienes/",
    nueva: true,
  },
  {
    nombre: "Tinta y Sueños 2",
    tipo: "juego",
    descripcion: "Comando Cuaderno: Pablo y Nico regresan en un run and gun retro, lleno de jefes, dentro de un cuaderno.",
    descripcionEn: "Retro run and gun action.",
    precio: "Gratis · compras en la app",
    icono: "iconos/tintaysuenos2.png",
    color: "#2B4C9B",
    estado: "disponible",
    appStore: "https://apps.apple.com/app/id6837414538",
  },
  {
    nombre: "Bella's Fury!",
    tipo: "juego",
    descripcion: "¡La ciudad la hartó, y Bella ya no se deja! Beat 'em up en pixel art por las calles de la Ciudad de México.",
    descripcionEn: "Pixel art beat 'em up.",
    precio: "Gratis · compras en la app",
    icono: "iconos/bellasfury.png",
    color: "#C2185B",
    estado: "disponible",
    appStore: "https://apps.apple.com/app/id6827362228",
  },
  {
    nombre: "MichiTower",
    tipo: "juego",
    descripcion: "Apila gatitos y no dejes que se caigan.",
    descripcionEn: "Stack kitties, don't drop them.",
    precio: "Gratis · compras en la app",
    icono: "iconos/michitower.png",
    color: "#F29E38",
    estado: "disponible",
    appStore: "https://apps.apple.com/app/id6827712803",
  },
  {
    nombre: "Tinta y Sueños",
    tipo: "juego",
    descripcion: "¡Pablo y Nico despiertan dentro de un cuaderno! Gotas de tinta contra monstruos de garabato.",
    descripcionEn: "Ink drops vs. doodle monsters.",
    precio: "Gratis",
    icono: "iconos/tintaysuenos.png",
    color: "#3A3A8C",
    estado: "disponible",
    appStore: "https://apps.apple.com/app/id6827356638",
  },
  {
    nombre: "Lupi: Alergias en etiquetas",
    tipo: "app",
    descripcion: "Revisa en segundos si un alimento menciona los alérgenos de tu familia.",
    descripcionEn: "Check food labels for family.",
    precio: "Gratis",
    icono: "iconos/lupi.png",
    color: "#2E9E8F",
    estado: "disponible",
    appStore: "https://apps.apple.com/app/id1306382446",
  },
  {
    nombre: "Mi Calculadora de Propinas",
    tipo: "app",
    descripcion: "¡De regreso y renovada! Calcula la propina y divide la cuenta entre amigos: partes iguales o cada quien lo suyo.",
    descripcionEn: "Split the bill with friends.",
    precio: "Gratis · compras en la app",
    icono: "iconos/propinas.png",
    color: "#3B4FD8",
    nueva: true,
    estado: "disponible",
    appStore: "https://apps.apple.com/mx/app/mi-calculadora-de-propinas/id548966271",
  },
];
