function validarEmail(email) {
  const verificarArroba = email.indexOf('@');
  if (verificarArroba === -1) return false;

  const pontoDepoisArroba = email.indexOf('.', verificarArroba);
  if (pontoDepoisArroba === -1) return false;

  return true;
}

console.log(validarEmail("karen.albuquerque.ads@email.com"));  
console.log(validarEmail("karen.albuquerque.ads.com"));   
console.log(validarEmail("karen.albuquerque.ads@com"));   
