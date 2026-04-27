// 1. Funzione Dichiarativa
function sommaDichiarativa(a, b) {
  return a + b;
}

// 2. Funzione Anonima
const sommaAnonima = function (a, b) {
  return a + b;
};

// 3. Arrow Function
const sommaArrow = (a, b) => a + b;

// --- Test dei risultati in console ---
console.log("Risultato Dichiarativa:", sommaDichiarativa(10, 5));
console.log("Risultato Anonima:", sommaAnonima(20, 10));
console.log("Risultato Arrow:", sommaArrow(5, 5));
