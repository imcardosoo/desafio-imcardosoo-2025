class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    
    const animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };

    
    function contemSequencia(listaPessoa, listaAnimal) {
      let indiceAnimal = 0;
      for (let brinquedo of listaPessoa) {
        if (brinquedo === listaAnimal[indiceAnimal]) {
          indiceAnimal++;
        }
        if (indiceAnimal === listaAnimal.length) return true;
      }
      return indiceAnimal === listaAnimal.length;
    }

    
    const p1 = brinquedosPessoa1.split(',').map(s => s.trim());
    const p2 = brinquedosPessoa2.split(',').map(s => s.trim());
    const ordem = ordemAnimais.split(',').map(s => s.trim());

    
    const animaisVistos = new Set();
    for (let animal of ordem) {
      if (!animais[animal]) {
        return { erro: "Animal inválido" };
      }
      if (animaisVistos.has(animal)) {
        return { erro: "Animal inválido" };
      }
      animaisVistos.add(animal);
    }

    
    const brinquedosValidos = new Set();
    for (let animal in animais) {
      for (let brinquedo of animais[animal].brinquedos) {
        brinquedosValidos.add(brinquedo);
      }
    }

    const brinquedosVistosP1 = new Set();
    for (let brinquedo of p1) {
      if (!brinquedosValidos.has(brinquedo)) {
        return { erro: "Brinquedo inválido" };
      }
      if (brinquedosVistosP1.has(brinquedo)) {
        return { erro: "Brinquedo inválido" };
      }
      brinquedosVistosP1.add(brinquedo);
    }

    const brinquedosVistosP2 = new Set();
    for (let brinquedo of p2) {
      if (!brinquedosValidos.has(brinquedo)) {
        return { erro: "Brinquedo inválido" };
      }
      if (brinquedosVistosP2.has(brinquedo)) {
        return { erro: "Brinquedo inválido" };
      }
      brinquedosVistosP2.add(brinquedo);
    }

    
    const resultados = [];
    const adotadosP1 = [];
    const adotadosP2 = [];

    for (let nomeAnimal of ordem) {
      const animal = animais[nomeAnimal];
      let podeP1 = contemSequencia(p1, animal.brinquedos);
      let podeP2 = contemSequencia(p2, animal.brinquedos);

      
      if (nomeAnimal === "Loco") {
        podeP1 = adotadosP1.length > 0;
        podeP2 = adotadosP2.length > 0;
      }

    
      if (animal.tipo === "gato") {
        
        const brinquedosGato = animal.brinquedos;
        
        const brinquedoUsadoP1 = brinquedosGato.some(brinquedo => 
          p1.includes(brinquedo) && adotadosP1.some(adotado => 
            animais[adotado].tipo === "gato" && animais[adotado].brinquedos.includes(brinquedo)
          )
        );
        
        const brinquedoUsadoP2 = brinquedosGato.some(brinquedo => 
          p2.includes(brinquedo) && adotadosP2.some(adotado => 
            animais[adotado].tipo === "gato" && animais[adotado].brinquedos.includes(brinquedo)
          )
        );

        if (brinquedoUsadoP1) podeP1 = false;
        if (brinquedoUsadoP2) podeP2 = false;
      }

      
      let destino = "abrigo";
      
      if (podeP1 && podeP2) {
        destino = "abrigo"; 
      } else if (podeP1 && adotadosP1.length < 3) {
        destino = "pessoa 1";
        adotadosP1.push(nomeAnimal);
      } else if (podeP2 && adotadosP2.length < 3) {
        destino = "pessoa 2";
        adotadosP2.push(nomeAnimal);
      }

      resultados.push(`${nomeAnimal} - ${destino}`);
    }

    
    resultados.sort((a, b) => a.localeCompare(b));

    return { lista: resultados };
  }
}

export { AbrigoAnimais };