function creaContatoreAutomatico(intervallo) {
  let count = 0;
  return () => {
    setInterval(() => {
      count++;
      console.log(`Il contatore è arrivato a ${count}`);
    }, intervallo);
  };
}

const contaOgniSecondo = creaContatoreAutomatico(1000);
contaOgniSecondo();
