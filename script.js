function submitForm() {
  const name = document.getElementById('fname').value;
  const email = document.getElementById('femail').value;
  const phone = document.getElementById('fphone').value;
  const service = document.getElementById('fservice').value;
  const msg = document.getElementById('fmsg').value;

  // validation
  if (!name || !phone || !msg) {
    alert("Iltimos, majburiy maydonlarni to‘ldiring!");
    return;
  }

  const text =
    "🆕 Yangi zakaz!\n\n" +
    "👤 Ism: " + name + "\n" +
    "📧 Email: " + email + "\n" +
    "📞 Telefon: " + phone + "\n" +
    "🛠 Xizmat: " + service + "\n" +
    "💬 Xabar: " + msg;

  const token = "8579069304:AAGmMAmxBQXj7VHOc0LUi2rFwlnmrxBAHVE";
  const chat_id = "715813049";

  fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chat_id,
      text: text
    })
  })
  .then(res => res.json())
  .then(data => {
    document.getElementById("form-success").style.display = "block";
  })
  .catch(err => {
    alert("Xatolik yuz berdi");
    console.log(err);
  });
}r