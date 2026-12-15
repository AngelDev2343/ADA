// Lista de juegos del menú. Edita, añade o quita entradas.
//   titulo: nombre que aparece sobre la portada al seleccionarla
//   url:    página que se abre al elegir el juego (vacío = juego de ejemplo)
//   imagen: portada cuadrada (ej. "img/mi-juego.jpg"); si está vacía se usa el color con el título
//   color:  color de la portada de ejemplo
//   versiones: (opcional, en lugar de url) lista de { nombre, url, nota } para elegir versión al abrir
const JUEGOS = [
    { titulo: "Pool", url: "pool/index.html", imagen: "icons/pool.jpg", color: "#000000" },
    { titulo: "Ajedrez", url: "ajedrez/index.html", imagen: "icons/ajedrez.jpg", color: "#000000" },
    { titulo: "Zombie Invasion", url: "zombie-invasion/index.html", imagen: "icons/zombie.jpg", color: "#000000" },
    { titulo: "Meteor Maps", url: "meteor-maps/index.html", imagen: "icons/meteor.jpg", color: "#000000" },
    { titulo: "Explodes The Planet", url: "explodes-the-planet/index.html", imagen: "icons/explodes.jpg", color: "#000000" },
    { titulo: "8 Ball Magic", url: "8-ball-magic/index.html", imagen: "icons/8ball.jpg", color: "#000000" },
];
