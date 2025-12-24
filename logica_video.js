/* LOGICA DE VIDEO PARA DOMUS MAGI */
const videoPlayer = document.querySelector("#ar-video-player");

// Esta función cambia el video según el ángulo de la carta
function actualizarVideoSegunRotacion(anguloZ) {
    if (anguloZ > -45 && anguloZ < 45) {
        videoPlayer.setAttribute("src", "#vid_ataque"); // NORTE
    } else if (anguloZ > 135 && anguloZ < 225) {
        videoPlayer.setAttribute("src", "#vid_defensa"); // SUR
    } else if (anguloZ > 45 && anguloZ < 135) {
        videoPlayer.setAttribute("src", "#vid_cura");    // ESTE
    } else if (anguloZ > 225 && anguloZ < 315) {
        videoPlayer.setAttribute("src", "#vid_magia");   // OESTE
    }
}