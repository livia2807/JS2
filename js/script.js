function verificar(){
    const valor =  document.getElementById("ternario").value;
    (valor === "1")? alert("O número digitado é 1"): alert ("numero igual a 2");

}
function verificar2(){
    const valor =  document.getElementById("ternario2").value;
    if(valor === "1"){
        alert("O número digitado é 1");
    }
    else{
        alert ("numero igual a 2");
    }

}
//----------------------------------------------------------------------------------------

    //Exercicio2
    function pesquisar(){
    const nome = document.getElementById("nome").value;
    const img = document.getElementById("imagem");

    if(nome === "dragon ball" || nome === "Dragon Ball" || nome === "Dragon ball"){
        img.setAttribute('src', 'img/dragon.png');
    }
    else if(nome === "digmon" || nome === "Digmon"){
        img.setAttribute('src', 'img/imagem.png')
    }
    else if (nome === "google"){
        window.location.href = "https://www.google.com.br"
    }

    else{
        img.setAttribute('src', 'img/homem.png');
    }
}
