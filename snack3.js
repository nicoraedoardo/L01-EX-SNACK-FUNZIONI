function eseguiOperazione(a, b, operazione) {
  return operazione(a, b);
}

const somma = (a, b) => a + b;
const moltiplica = (a, b) => a * b;
const sottrazione = (a, b) => a - b;

console.log("Risultato Somma:", eseguiOperazione(10, 5, somma));
console.log("Risultato Moltiplicazione:", eseguiOperazione(10, 5, moltiplica));
console.log("Risultato Sottrazione:", eseguiOperazione(10, 5, sottrazione));
