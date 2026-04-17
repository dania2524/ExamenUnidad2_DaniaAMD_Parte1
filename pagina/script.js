function toggleAnim(tipo) {
    const elemento = document.querySelector("." + tipo);

    if (elemento.classList.contains("animate")) {
        elemento.classList.remove("animate");
    } else {
        elemento.classList.add("animate");
    }
}