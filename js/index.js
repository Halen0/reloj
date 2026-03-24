const hora = document.querySelector(".hora");
const minuto = document.querySelector(".minuto");
const segundo = document.querySelector(".segundo");
const marcas = document.querySelector(".marcas");

function actualizarReloj() {
    const time = new Date();

    const h = time.getHours() % 12;
    const m = time.getMinutes();
    const s = time.getSeconds();
    const ms = time.getMilliseconds();

    const segundos = s + ms / 1000;
    const minutos = m + segundos / 60;
    const horas = h + minutos / 60;

    // 🔥 acumulamos vueltas
    segundo.style.transform = `rotate(${segundos * 6 + 360 * m}deg)`;
    minuto.style.transform = `rotate(${minutos * 6 + 360 * h}deg)`;
    hora.style.transform = `rotate(${horas * 30}deg)`;

    requestAnimationFrame(actualizarReloj);
}

actualizarReloj();



for (let i = 1; i <= 60; i++) {
    const div = document.createElement("div");
    div.classList.add("marca");
    div.style.setProperty("--i", i);
    marcas.appendChild(div);
}