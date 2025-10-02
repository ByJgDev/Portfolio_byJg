let circulo = document.querySelector(".circulo")
let imagemCopo = document.querySelector(".imagem-copo")

function mudarCor(cor){
    console.log(cor)
circulo.style.backgroundColor = cor
}
/**
 * Fun o que troca a imagem dentro do container de imagem (.imagem-copo)
 * @param {string} imagem - caminho da imagem a ser trocada
 */
function trocaImagem(imagem){
    imagemCopo.src = imagem
}
