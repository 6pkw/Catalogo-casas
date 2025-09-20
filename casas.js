let casasData = [];

async function cargarCasas(categoriaInicial = null) {
  try {
    const response = await fetch("casasdb.json");
    casasData = await response.json();

    if (categoriaInicial) {
      mostrarCasas(casasData.filter((c) => c.categoria === categoriaInicial));
    } else {
      mostrarCasas(casasData);
    }
  } catch (error) {
    console.error("Error cargando casas:", error);
  }
}

function mostrarCasas(casas) {
  const galeriaGrid = document.querySelector(".galeria-grid");
  galeriaGrid.innerHTML = "";

  if (casas.length === 0) {
    galeriaGrid.innerHTML = "<p>No hay propiedades disponibles.</p>";
    return;
  }

  casas.forEach((casa) => {
    const galeriaItem = document.createElement("div");
    galeriaItem.className = "galeria-item";

    galeriaItem.style.cursor = "pointer";
    galeriaItem.setAttribute("data-galeria-id", casa.id);

    galeriaItem.innerHTML = `
      <img src="${casa.imagen}" alt="${casa.nombre}" />
      <div class="galeria-info">
        <h3>${casa.nombre}</h3>
        <p>${casa.ciudad} - ${casa.area}</p>
        <p><strong>$${casa.precio_actual.toLocaleString()}</strong> 
           <del>$${casa.precio_anterior.toLocaleString()}</del></p>
      </div>
    `;

    galeriaItem.addEventListener("click", () => {
      mostrarDetallesCasas(casa.id);
    });

    galeriaGrid.appendChild(galeriaItem);
  });
}

function mostrarDetallesCasas(casaId) {
  const casa = casasData.find((c) => c.id === casaId);

  if (!casa) return;

  document.getElementById("modalImage").src = casa.imagen;
  document.getElementById("modalImage").alt = casa.nombre;
  document.getElementById("modalTitle").textContent = casa.nombre;
  document.getElementById("modalCiudad").textContent = casa.ciudad;
  document.getElementById("modalArea").textContent = casa.area;
  document.getElementById("modalHabitaciones").textContent = casa.habitaciones;
  document.getElementById("modalBanos").textContent = casa.baños;
  document.getElementById("modalParqueaderos").textContent = casa.parqueaderos;
  document.getElementById("modalPrecio").textContent = `$${casa.precio_actual.toLocaleString()}`;

  document.getElementById("casaModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function cerrarModal() {
  document.getElementById("casaModal").classList.add("hidden");
  document.body.style.overflow = "auto";
}

document.addEventListener("DOMContentLoaded", function () {
  const categoria = document.body.getAttribute("data-categoria");
  cargarCasas(categoria);

  document.querySelector(".close-btn").addEventListener("click", cerrarModal);

  document.getElementById("casaModal").addEventListener("click", function (e) {
    if (e.target === this) {
      cerrarModal();
    }
  });
});
