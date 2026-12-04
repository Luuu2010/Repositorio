let boton = document.getElementById("btnEnviar");

if (boton) {
    boton.addEventListener("click", () => {
        let puntaje = 0;

        if (document.getElementById("escuela5").checked) puntaje++;
        if (document.getElementById("director4").checked) puntaje++;
        if (document.getElementById("amigos1").checked) puntaje++;
        if (document.getElementById("villano2").checked) puntaje++;
        if (document.getElementById("deporte2").checked) puntaje++;
        if (document.getElementById("sombrero1").checked) puntaje++;
        if (document.getElementById("casas1").checked) puntaje++;
        if (document.getElementById("buho1").checked) puntaje++;
        if (document.getElementById("cicatriz5").checked) puntaje++;
        if (document.getElementById("anden3").checked) puntaje++;

        localStorage.setItem("total", puntaje);
        window.location.href = "Fin.html";
    });
}

let resultado = document.querySelector(".puntaje");
let mensajePuntaje = document.querySelectorAll(".subrayado")[0];

if (resultado) {
    let puntos = Number(localStorage.getItem("total")) || 0;
    console.log("Tu puntaje fue:" + puntos);
    resultado.textContent = puntos + "/10";

}