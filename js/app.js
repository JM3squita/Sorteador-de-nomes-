let amigos = [];

function adicionar() {
    let nomeAmigo = document.getElementById('nome-amigo');
    if (nomeAmigo.value == '') {
        alert('Nenhum nome');
        return;
    }
    let lista = document.getElementById('lista-amigos');

    let nomeMaiusculo = nomeAmigo.value.toUpperCase();

    if(amigos.includes(nomeMaiusculo)) {
        alert('Essa nome ja esta na lista, adicione um sobrenome!');
        return;
    } else {
        amigos.push(nomeMaiusculo);
    }
    

    if (lista.textContent == '') {
        lista.textContent = nomeAmigo.value
    } else {
        lista.textContent = lista.textContent + ', ' + nomeAmigo.value;
    }
    nomeAmigo.value = '';    
}

function embaralha(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function sortear() {
    if (amigos.length < 3) {
        alert('Adicione no mínimo 3 amigos!')
        return;
    }
    embaralha(amigos);
    let sorteados = document.getElementById('lista-sorteio');
    for (let i = 0; i < amigos.length; i++ ) {

        if (i == amigos.length - 1) {
            sorteados.innerHTML = sorteados.innerHTML + amigos[i] + '->' + amigos[0] + '<br>'
        } else {
            sorteados.innerHTML = sorteados.innerHTML + amigos[i] + '->' + amigos[i + 1] + '<br>'
        }
        
    } 
}

function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}