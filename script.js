const WHATSAPP_NUMBER = "5491163692069";

// ACÁ EDITÁS TUS PRODUCTOS, MEDIDAS, FOTOS Y PRECIOS BASE
const productos = [
  {
    id: "estanteria-mural",
    nombre: "Estantería Mural a Medida",
    categoria: "estanterias",
    etiqueta: "Configurable",
    tipoPrecio: "Desde",
    precioBase: "$145.000",
    ancho: "1,40 m",
    alto: "0,60 m",
    fondo: "0,30 m",
    imagenPrincipal: "img/estanteria-3.jpg",
    imagenHover: "img/estanteria-a-medida.jpg",
    galeria: [
      "img/estanteria-3.jpg",
      "img/estanteria-a-medida.jpg",
      "img/estanteria-2.jpg",
      "img/estanteria-ambientada.jpg"
    ],
    configurableEstanteria: true,
    descripcion: "Módulo aéreo para libros, plantas o decoración. Configurá la cantidad de módulos y estantes según el espacio y la pared.",
    estructura: "Marcos verticales en caño estructural continuo soldado a escuadra con anclaje reforzado a pared.",
    madera: "Tablas macizas con sellado antihumedad (Pino seleccionado en precio base; opciones en Kiri, Guayubira o Petiribí)."
  },
  {
    id: "mesa-auxiliar-c",
    nombre: "Mesa Auxiliar en 'C' para Sillón",
    categoria: "living",
    etiqueta: "Más vendida",
    tipoPrecio: "Desde",
    precioBase: "$100.000",
    ancho: "0,30 m",
    alto: "0,70 m",
    fondo: "0,40 m",
    imagenPrincipal: "img/mesita-auxiliar.jpg",
    imagenHover: "img/mesa-auxiliar-living.jpg",
    galeria: ["img/mesita-auxiliar.jpg", "img/mesa-auxiliar-living.jpg"],
    configurableEstanteria: false,
    descripcion: "Mesa lateral deslizante pensada para encastrar bajo la base del sillón. Nuestra línea más elegida en madera de guayubira.",
    estructura: "Perfilería de acero liviana y firme con apoyo antirrayaduras y terminación negro satinado.",
    madera: "Madera maciza de Guayubira (referencia principal de taller) con terminación sellada."
  },
  {
    id: "escritorio-minimalista",
    nombre: "Escritorio Minimalista Industrial",
    categoria: "living",
    etiqueta: "Home Office",
    tipoPrecio: "Precio base",
    precioBase: "$195.000",
    ancho: "1,20 m",
    alto: "0,72 m",
    fondo: "0,60 m",
    imagenPrincipal: "img/escritorio-1.jpg",
    imagenHover: "img/escritorio-2.jpg",
    galeria: ["img/escritorio-1.jpg", "img/escritorio-2.jpg"],
    configurableEstanteria: false,
    descripcion: "Escritorio de trabajo y estudio de perfil estilizado y máxima rigidez estructural con travesaño de refuerzo.",
    estructura: "Caño estructural soldado y pulido al ras con acabado negro satinado.",
    madera: "Tapa en madera maciza tratada con sellador y laca poliuretánica."
  },
  {
    id: "rack-tv",
    nombre: "Rack TV Industrial",
    categoria: "living",
    etiqueta: "A medida",
    tipoPrecio: "Desde",
    precioBase: "$220.000",
    ancho: "1,30 m",
    alto: "0,50 m",
    fondo: "0,40 m",
    imagenPrincipal: "img/rack.jpg",
    imagenHover: "img/rack-living.jpg",
    galeria: ["img/rack.jpg", "img/rack-living.jpg"],
    configurableEstanteria: false,
    descripcion: "Mueble bajo para TV, consolas y equipo de audio de dos niveles con estética industrial limpia.",
    estructura: "Caño estructural pesado en terminación negro satinado.",
    madera: "2 niveles en madera maciza (Guayubira, Petiribí, Kiri o Pino)."
  },
  {
    id: "barra-banquetas",
    nombre: "Juego Mesa Alta / Barra + 4 Banquetas",
    categoria: "mesas",
    etiqueta: "Set completo",
    tipoPrecio: "Precio base",
    precioBase: "$460.000",
    ancho: "1,20 m",
    alto: "1,00 m",
    fondo: "0,60 m",
    imagenPrincipal: "img/barra-banquetas.jpg",
    imagenHover: "img/barra-banquetas.jpg",
    galeria: ["img/barra-banquetas.jpg"],
    configurableEstanteria: false,
    descripcion: "Set tipo bar/quincho ideal para cocinas integradas o galerías. Las 4 banquetas (0,30 x 0,75 x 0,30 m) se guardan debajo de la mesa.",
    estructura: "Chasis en caño estructural soldado a escuadra con apoyapiés perimetrales reforzados.",
    madera: "Tapa y asientos en madera maciza lijada suave al tacto y sellada con laca poliuretánica."
  },
  {
    id: "banco-exterior",
    nombre: "Banco de Exterior / Jardín con Respaldo",
    categoria: "exterior",
    etiqueta: "Exterior",
    tipoPrecio: "Desde",
    precioBase: "$185.000",
    ancho: "1,50 m",
    alto: "0,85 m",
    fondo: "0,55 m",
    imagenPrincipal: "img/banco-exterior-1.jpg",
    imagenHover: "img/banco-exterior-2.jpg",
    galeria: [
      "img/banco-exterior-1.jpg",
      "img/banco-exterior-2.jpg",
      "img/banco-exterior-3.jpg"
    ],
    configurableEstanteria: false,
    descripcion: "Banco de jardín y galería en estructura de acero reforzado con asiento y respaldo en listones de madera maciza tratada para intemperie.",
    estructura: "Caño estructural soldado a escuadra con protección anticorrosiva y esmalte negro satinado.",
    madera: "Listones de madera maciza (Guayubira / madera dura de exterior) protegidos con Cetol / laca exterior."
  }
];

const trabajosRealizados = {
  "barra-parrillera": {
    titulo: "Barra Móvil Parrillera + Banquetas",
    etiqueta: "QUINCHO & PARRILLA • 55.845",
    descripcion: "Barra con ruedas reforzadas, manija lateral de caño, estante inferior de madera maciza, rejilla de metal desplegado y juego de banquetas con sello grabado 55.845.",
    fotos: [
      "img/trabajo-barra-1.jpg",
      "img/trabajo-barra-2.jpg",
      "img/trabajo-barra-3.jpg"
    ],
    mensajeWA: "Hola 55.845! Vi la Barra Móvil Parrillera en Trabajos Realizados y quiero pedir presupuesto."
  },
  "chulengo": {
    titulo: "Parrilla Chulengo con Refractarios",
    etiqueta: "HERRERÍA PARRILLERA • 55.845",
    descripcion: "Construcción reforzada con base de ladrillos refractarios, emparrillado desmontable combinado (varilla redonda + metal desplegado), tapa con cadena de tope y pintura alta temperatura.",
    fotos: [
      "img/trabajo-chulengo-1.jpg",
      "img/trabajo-chulengo-2.jpg",
      "img/trabajo-chulengo-3.jpg"
    ],
    mensajeWA: "Hola 55.845! Vi la Parrilla Chulengo en Trabajos Realizados y quiero consultar precio."
  }
};

const grid = document.getElementById("products-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

function generarLinkWhatsApp(texto) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
}

function renderProductos(filtro = "todos") {
  grid.innerHTML = "";
  const filtrados = filtro === "todos"
    ? productos
    : productos.filter(p => p.categoria === filtro);

  filtrados.forEach(prod => {
    const mensajeWA = `Hola 55.845! Me interesa el modelo *${prod.nombre}* (Medida ref: ${prod.ancho} x ${prod.alto} x ${prod.fondo} - ${prod.tipoPrecio} ${prod.precioBase}). Quisiera consultar o pedirlo a medida.`;

    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img-wrap">
        <span class="product-badge">${prod.etiqueta}</span>
        <img src="${prod.imagenPrincipal}" alt="${prod.nombre}" class="img-main">
        <img src="${prod.imagenHover}" alt="${prod.nombre} vista alternativa" class="img-hover">
      </div>
      <div class="product-body">
        <h3>${prod.nombre}</h3>
        <p class="product-desc">${prod.descripcion}</p>
        
        <div class="dimensions-box">
          <div class="dim-col"><span>ANCHO (A)</span><strong>${prod.ancho}</strong></div>
          <div class="dim-col"><span>ALTO (B)</span><strong>${prod.alto}</strong></div>
          <div class="dim-col"><span>FONDO (C)</span><strong>${prod.fondo}</strong></div>
        </div>

        <div class="price-box">
          <span class="price-label">${prod.tipoPrecio} en medida de referencia</span>
          <span class="price-value">${prod.precioBase}</span>
          <span class="price-note">*Variaciones en medidas, módulos o madera ajustan el precio</span>
        </div>

        <div class="card-actions">
          <button class="btn-card-outline" onclick="abrirDetalle('${prod.id}')">
            ${prod.configurableEstanteria ? "Configurar / Ficha" : "Ver Ficha Técnica"}
          </button>
          <a href="${generarLinkWhatsApp(mensajeWA)}" target="_blank" class="btn-card-wa">Pedir / Consultar</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// FILTROS DE CATEGORÍA
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProductos(btn.dataset.filter);
  });
});

// MODAL DE DETALLE Y CONFIGURACIÓN
const modal = document.getElementById("product-modal");
const modalContent = document.getElementById("modal-content");

window.abrirDetalle = function(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;

  const fotosHtml = prod.galeria.map(src =>
    `<img src="${src}" alt="${prod.nombre}" style="width:100%; height:220px; object-fit:cover;">`
  ).join("");

  const configuradorHtml = prod.configurableEstanteria ? `
    <div style="background: #fff; border: 1px solid #e2dcd5; padding: 14px; margin-bottom: 18px;">
      <strong style="display:block; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
        Configurá tu estantería para el presupuesto:
      </strong>
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
        <div>
          <label for="cfg-modulos" style="display:block; font-size:11px; margin-bottom:4px;">Cantidad de módulos</label>
          <select id="cfg-modulos" onchange="actualizarLinkEstanteria('${prod.id}')" style="width:100%; padding:8px; border:1px solid #ccc;">
            <option value="1 módulo">1 módulo</option>
            <option value="2 módulos" selected>2 módulos (Doble)</option>
            <option value="3 módulos">3 módulos</option>
          </select>
        </div>
        <div>
          <label for="cfg-niveles" style="display:block; font-size:11px; margin-bottom:4px;">Cantidad de estantes</label>
          <select id="cfg-niveles" onchange="actualizarLinkEstanteria('${prod.id}')" style="width:100%; padding:8px; border:1px solid #ccc;">
            <option value="2 estantes">2 estantes</option>
            <option value="3 estantes" selected>3 estantes</option>
            <option value="4 estantes">4 estantes</option>
          </select>
        </div>
      </div>
    </div>
  ` : "";

  const mensajeInicial = prod.configurableEstanteria
    ? `Hola 55.845! Quiero cotizar *${prod.nombre}* configurado con *2 módulos* y *3 estantes*.`
    : `Hola 55.845! Vi la ficha técnica de *${prod.nombre}* (${prod.tipoPrecio} ${prod.precioBase}) y quiero consultar.`;

  modalContent.innerHTML = `
    <span class="eyebrow">FICHA TÉCNICA • 55.845</span>
    <h2 style="font-size: 34px; margin-bottom: 12px;">${prod.nombre}</h2>
    <p style="font-size: 14px; color: #555; margin-bottom: 18px;">${prod.descripcion}</p>
    
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom: 18px;">
      ${fotosHtml}
    </div>

    ${configuradorHtml}

    <div style="background: #f5efea; padding: 16px; margin-bottom: 20px; font-size: 13px;">
      <p style="margin-bottom: 8px;"><strong>Estructura:</strong> ${prod.estructura}</p>
      <p style="margin-bottom: 8px;"><strong>Madera:</strong> ${prod.madera}</p>
      <p><strong>Medidas de referencia:</strong> Ancho ${prod.ancho} | Alto ${prod.alto} | Fondo ${prod.fondo}</p>
    </div>

    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
      <div>
        <span style="font-size: 11px; color: #666; display:block;">${prod.tipoPrecio.toUpperCase()} DE REFERENCIA</span>
        <strong style="font-size: 24px;">${prod.precioBase}</strong>
        <span style="font-size: 11px; color: #745b46; display:block;">Cualquier variación en medidas, módulos o madera se refleja en el precio.</span>
      </div>
      <a id="modal-wa-link" href="${generarLinkWhatsApp(mensajeInicial)}" target="_blank" class="btn-primary">Consultar por WhatsApp</a>
    </div>
  `;
  modal.classList.remove("hidden");
};

window.actualizarLinkEstanteria = function(id) {
  const prod = productos.find(p => p.id === id);
  const modulos = document.getElementById("cfg-modulos").value;
  const niveles = document.getElementById("cfg-niveles").value;
  const linkEl = document.getElementById("modal-wa-link");
  if (prod && linkEl) {
    const msg = `Hola 55.845! Quiero cotizar *${prod.nombre}* configurado con *${modulos}* y *${niveles}*.`;
    linkEl.href = generarLinkWhatsApp(msg);
  }
};

window.abrirTrabajo = function(clave) {
  const trab = trabajosRealizados[clave];
  if (!trab) return;

  const fotosHtml = trab.fotos.map(src =>
    `<img src="${src}" alt="${trab.titulo}" style="width:100%; height:220px; object-fit:cover;">`
  ).join("");

  modalContent.innerHTML = `
    <span class="eyebrow">${trab.etiqueta}</span>
    <h2 style="font-size: 34px; margin-bottom: 12px;">${trab.titulo}</h2>
    <p style="font-size: 14px; color: #555; margin-bottom: 18px;">${trab.descripcion}</p>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom: 22px;">
      ${fotosHtml}
    </div>
    <div style="display:flex; justify-content:flex-end;">
      <a href="${generarLinkWhatsApp(trab.mensajeWA)}" target="_blank" class="btn-primary">Pedir cotización por WhatsApp</a>
    </div>
  `;
  modal.classList.remove("hidden");
};

document.getElementById("modal-close-btn").onclick = () => modal.classList.add("hidden");
document.getElementById("modal-close-bg").onclick = () => modal.classList.add("hidden");

// FORMULARIO COTIZADOR A WHATSAPP
document.getElementById("whatsapp-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const mueble = document.getElementById("tipo-mueble").value;
  const medidas = document.getElementById("medidas").value || "Estándar";
  const madera = document.getElementById("madera").value;
  const comentarios = document.getElementById("comentarios").value || "Sin comentarios extra";

  const mensaje = `Hola 55.845! Quiero pedir presupuesto por un mueble:\n\n` +
    `• *Modelo:* ${mueble}\n` +
    `• *Medidas:* ${medidas}\n` +
    `• *Madera:* ${madera}\n` +
    `• *Detalles:* ${comentarios}`;

  window.open(generarLinkWhatsApp(mensaje), "_blank");
});

// INICIALIZAR
renderProductos();