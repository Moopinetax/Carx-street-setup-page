const form = document.getElementById("setupForm");
const list = document.getElementById("setupList");

// Cargar setups guardados
document.addEventListener("DOMContentLoaded", loadSetups);

form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const setup = {
        carName: document.getElementById("carName").value,
        category: document.getElementById("category").value,
        engine: document.getElementById("engine").value,
        suspension: document.getElementById("suspension").value,
        transmission: document.getElementById("transmission").value,
        tires: document.getElementById("tires").value,
        extra: document.getElementById("extra").value,
        date: new Date().toLocaleString()
    };

    saveSetup(setup);
    form.reset();
    loadSetups();
});

function saveSetup(setup) {
    let data = JSON.parse(localStorage.getItem("carxSetups")) || [];
    data.push(setup);
    localStorage.setItem("carxSetups", JSON.stringify(data));
}

function loadSetups() {
    list.innerHTML = "";
    let data = JSON.parse(localStorage.getItem("carxSetups")) || [];

    data.forEach((setup, index) => {
        const div = document.createElement("div");
        div.className = "setup-card";

        div.innerHTML = `
            <h3>${setup.carName} (${setup.category})</h3>
            <p><strong>Motor:</strong> ${setup.engine}</p>
            <p><strong>Suspensión:</strong> ${setup.suspension}</p>
            <p><strong>Transmisión:</strong> ${setup.transmission}</p>
            <p><strong>Neumáticos:</strong> ${setup.tires}</p>
            <p><strong>Notas:</strong> ${setup.extra}</p>
            <p class="date">Guardado: ${setup.date}</p>
            <button onclick="deleteSetup(${index})">Eliminar</button>
        `;

        list.appendChild(div);
    });
}

function deleteSetup(index) {
    let data = JSON.parse(localStorage.getItem("carxSetups")) || [];
    data.splice(index, 1);
    localStorage.setItem("carxSetups", JSON.stringify(data));
    loadSetups();
}
