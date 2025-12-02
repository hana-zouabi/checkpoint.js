function trouverMax(tab) {
  let max = tab[0]; // on part du premier élément

  for (let i = 1; i < tab.length; i++) {
    if (tab[i] > max) {
      max = tab[i];
    }
  }

  return max;
}

function sommeTableau(tab) {
  let somme = 0;

  for (let i = 0; i < tab.length; i++) {
    somme = somme + tab[i]; // ajouter chaque élément
  }

  return somme;
}

function filtrerPositifs(tab) {
  let resultat = [];

  for (let i = 0; i < tab.length; i++) {
    if (tab[i] > 0) {
      // condition : élément > 0
      resultat.push(tab[i]); // ajouter à nouveau tableau
    }
  }

  return resultat;
}
