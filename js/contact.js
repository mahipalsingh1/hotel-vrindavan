function sendWhatsApp() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const msg = document.getElementById("message").value;

  const text = `Hotel Vrindavan Inquiry:%0AName: ${name}%0APhone: ${phone}%0AMessage: ${msg}`;
  window.open(`https://wa.me/919876543210?text=${text}`, "_blank");
}
