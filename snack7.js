function eseguiferma(messaggio, intervallo, durata) {
  const intervalId = setInterval(() => {
    console.log(messaggio);
  }, intervallo);

  setTimeout(() => {
    clearInterval(intervalId);
  }, durata);
}

eseguiferma("sto eseguendo...", 1000, 5000);
