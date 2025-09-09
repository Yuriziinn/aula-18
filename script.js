// Enquanto (while)

let numero = 10


// Repetir enquanto condição for VERDADEIRA
// while (numero >= 6 ) {
//     console.log('Aprovado!')
//     numero = Number(prompt('Digite a proxima nota'))
// }

// console.log('Reprovado!')

// Sorveteria Gelada

let mais = 's'
let pedido = ''

while (mais === 's') {
    let novo = prompt('Digite o saber')
    // Acumulando Pedido
    pedido += novo + ' | '
    mais = prompt('Algo mais senhor(a)?')
}

console.log('Pedido Pronto!')
console.log(pedido)
