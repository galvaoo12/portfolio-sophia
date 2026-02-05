//1. criamos uma variavel 'conatador' para controlar 
// qual imagem deve aparecer 
let contador = 1;

//2. criamos a função 'setInterval' de 5000 milissegundos (5 segundos)
// ele vai executar a 'proxImag' repetidamente a cada 5 segundos
setInterval(function() {
    proxImag();
}, 5000);
//3. criamos a função 'proxImag' que vai trocar a imagem
function proxImag() {
    //toda vez que função roda, somamos +1 ao contador para ir para a proxima imagem//
    contador++;
    //Lógica de repetição 
    //Como agora usamos 4 imagens, reiniciamos para 1 e o carrossel voltará
    //para o início (loop)
    if (contador > 4) {
        contador = 1;
    }
    //MANIPULAÇÃO DO HTML (DOM):
    //Aqui o JavaScript procura no HTML, o elemento que tem o id "radio" + o valor do contador.
    //O 'checked =true' marca aqueles inpus do radio automaticamente. Quando o radio é marcado, a imagem correspondente é exibida.
    document.getElementById("radio" + contador) = true;

}


