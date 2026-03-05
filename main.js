function init(){
    const districtSelect = document.getElementById("district");
    const levelSelect = document.getElementById("level");

    municipios.data.forEach(muni => {
        const option = document.createElement("option");
        option.value = muni;
        option.textContent = muni;
        districtSelect.appendChild(option);
    });

    niveles.data.forEach(nivel => {
        const option = document.createElement("option");
        option.value = nivel;
        option.textContent = nivel;
        levelSelect.appendChild(option);
    });

}

function search(){
    const text = document.getElementById("searchText").value.toLowerCase();
    const district = document.getElementById("district").value;
    const level = document.getElementById("level").value;
    const results = document.querySelector(".results");

    results.innerHTML = "";

    const filtered = escuelas.data.filter(escuela => {
        const textMatch = escuela.localidad.toLowerCase().includes(text);
        const districtMatch = district === "" || escuela.municipio === district;
        const levelMatch = level === "" || escuela.nivel === level;

        return textMatch && districtMatch && levelMatch;
    });


  filtered.forEach(escuela => {
    const card = `
      <div class="card">
        <h3 class="card-title">${escuela.nombre}</h3>
        <p><strong>Clave:</strong> ${escuela.clave}</p>
        <p><strong>Location:</strong> ${escuela.municipio}, ${escuela.abrev}</p>
        <span class="tag">${escuela.control}</span>
      </div>

    `;
    results.innerHTML += card;
  });

}

document.getElementById("searchBtn").addEventListener("click", search);
init();
