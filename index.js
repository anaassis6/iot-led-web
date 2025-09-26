let lampadaAcesa = false;

function acenderLampada() {
  const img = document.getElementById('lampada');
  const botao = document.getElementById('botao');

  lampadaAcesa = !lampadaAcesa; 

  if (lampadaAcesa) {
    img.src = "./assets/aceso.jpg";  
    botao.textContent = "Apagar";
  } else {
    img.src = "./assets/apagado.jpg"; 
    botao.textContent = "Acender";
  }
}

document.getElementById('botao').addEventListener('click', acenderLampada);


