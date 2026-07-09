function limparNome(nomeOriginal = prompt("Escreva alguma coisa: ")){
    nomeLimpo = nomeOriginal.trim()
    return nomeLimpo
}
console.log(limparNome())