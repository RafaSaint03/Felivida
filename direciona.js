function enviarWhatsApp() {
    const numero = "5581998648180";
    const mensagem = encodeURIComponent("Olá! Vim pelo site Felivida e gostaria de saber mais sobre a adoção!!");
    window.open(`https://wa.me/${numero}?text=${mensagem}`, "_blank");
}
window.addEventListener('scroll', function() {
    const popup = document.getElementById('popupMss');
    if (window.scrollY > 200) {
        popup.style.display = 'block';
    }
});