function factorielle(n) {
  let resultat = 1;

  for (let i = 1; i <= n; i++) {
    resultat = resultat * i;
  }

  return resultat;
}

function estPremier(n) {
  if (n < 2) {
    return false; // 0 et 1 ne sont pas premiers
  }

  for (let i = 2; i < n; i++) {
    if (n % i === 0) {
      return false; // divisible par un autre nombre → pas premier
    }
  }

  return true; // aucun diviseur trouvé → nombre premier
}
function fibonacci(n) {
  let suite = [];

  let a = 0;
  let b = 1;

  for (let i = 0; i < n; i++) {
    suite.push(a); // ajouter le terme courant à la suite
    let suivant = a + b; // calculer le terme suivant
    a = b;
    b = suivant;
  }

  return suite;
}
