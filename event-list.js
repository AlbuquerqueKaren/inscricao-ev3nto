//Verifica se o email contém @ e .
function validarEmail(email) {
  const verificarArroba = email.indexOf('@');
  if (verificarArroba === -1) return false; 

  const pontoDepoisArroba = email.indexOf('.', verificarArroba);
  if (pontoDepoisArroba === -1) return false; 

  return true;
}

const form = document.getElementById('form-inscricao'); 
const lista = document.getElementById('lista-inscritos'); 

form.addEventListener('submit', function(event) {
  event.preventDefault(); 

  const nome = document.getElementById('nome').value.trim(); 
  const email = document.getElementById('email').value.trim(); 
  if (!nome || !email) { 
    alert('Por favor, preencha todos os campos.');
    return; 
  }

  if (!validarEmail(email)) { 
    alert('Por favor, insira um e-mail válido.');
    return;
  }

  const li = document.createElement('li'); 
  li.textContent = `${nome} - ${email}`; 
  lista.appendChild(li); 

  form.reset(); 
});

