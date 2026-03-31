function mostrarFrase() {
  let nombre = document.getElementById("nombre").value.trim();
  let alegria = parseInt(document.getElementById("alegria").value);
  let resultado = document.getElementById("resultado");
  let frase = "";

  if (nombre === "") {
    resultado.innerHTML = "⚠️ Por favor, escribe su nombre para hacer el mensaje más especial 💖";
    return;
  }

  if (isNaN(alegria) || alegria < 1 || alegria > 10) {
    resultado.innerHTML = "⚠️ Por favor, escribe un número válido del 1 al 10 😊";
    return;
  }

  if (alegria >= 1 && alegria <= 2) {
    frase = `💌 ${nombre}, aunque hoy tu corazón no esté en su mejor momento, quiero que recuerdes que incluso en tus días grises sigues siendo la persona más bonita que existe para mí. 💖`;
  } 
  else if (alegria >= 3 && alegria <= 4) {
    frase = `🌷 ${nombre}, a veces los días pesan un poco, pero aun así tu luz nunca deja de brillar. Eres alguien demasiado especial y mereces sonreír siempre. ✨`;
  } 
  else if (alegria >= 5 && alegria <= 6) {
    frase = `💕 ${nombre}, estás en un punto donde una sonrisa puede cambiarlo todo... y si pudiera, te regalaría mil razones para que hoy seas muy feliz. 💞`;
  } 
  else if (alegria >= 7 && alegria <= 8) {
    frase = `😍 ${nombre}, saber que te sientes bien ya hace bonito mi día, porque tu alegría tiene una forma muy especial de alegrar también mi corazón. 💘`;
  } 
  else if (alegria >= 9 && alegria <= 10) {
    frase = `❤️ ${nombre}, verte feliz es una de las cosas más hermosas que pueden existir. Si hoy sonríes, entonces el mundo ya es un lugar mucho más bonito. 💖`;
  }

  resultado.innerHTML = frase;
}