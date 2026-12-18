let boton = document.getElementById("btnEnviar");

boton.addEventListener("click", () => {
    let puntaje = 0;

    if (document.getElementById("independiente1").checked) puntaje++;

    if (document.getElementById("flamengo2").checked) puntaje++;

    if (document.getElementById("penarol3").checked) puntaje++;

    if (document.getElementById("atletico4").checked) puntaje++;

    if (document.getElementById("boca5").checked) puntaje++;

    if (document.getElementById("saopaulo6").checked) puntaje++;

    if (document.getElementById("america7").checked) puntaje++;

    if (document.getElementById("olimpia8").checked) puntaje++;

    if (document.getElementById("liga9").checked) puntaje++;

    if (document.getElementById("racing10").checked) puntaje++;

    if (document.getElementById("atletico11").checked) puntaje++;

    if (document.getElementById("santos12").checked) puntaje++;

    if (document.getElementById("colocolo13").checked) puntaje++;

    if (document.getElementById("river14").checked) puntaje++;

    if (document.getElementById("universitario15").checked) puntaje++;

     localStorage.setItem("total", puntaje);
    window.location.href = "index2.html"
});







