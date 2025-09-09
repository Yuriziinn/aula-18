let segredo = 'caderno'
let escolha = prompt('Chute')

while (segredo !== escolha) {
    console.log('Errou')
    escolha = prompt('Chute denovo')
}

console.log('Parabens vc Acertou')