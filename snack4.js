function creaTimer(tempo) {
  return () => {
    setTimeout(() => {
      console.log("Tempo scaduto!");
    }, tempo);
  };
}

const timer3s = creaTimer(3000);
timer3s();
