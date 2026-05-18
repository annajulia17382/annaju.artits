//Lista de artistas com nome e imagem local
const artistas = [
{ nome: "Conan Gray", imagem:"img/conan_gray.jpg"},
{ nome: "Ebony", imagem:"img/ebony.jpg"},
{ nome: "Malanie Martinez", imagem:"img/melanie_martinez.jpg"},
{ nome: "Nand Tsunami", imagem:"img/nanda_tsunami.jpg"},
{ nome: "Olivia Rodrigo", imagem:"img/olivia_rodigo.jpg"},
{ nome: "Sabrina Carpenter", imagem:"img/sabrina_carpenter.jpg"},

];
//começa todos os votos zerados
const votos = new Array (artistas.length)

//Guarda local que está sendo exibido agora
let indice1, indice2;

//Seleciona os elementos na página
const cartao1 = document.getElementById("cartao1")
const cartao2 = document.getElementById("cartao2")
const resultado = document.getElementById("resultado")
const barras = document.getElementById("barras")
const avisoProx = document.getElementById("proximo-aviso")

//Sorteia um par novo par de times diferentes
function sortearPar(){
    indice1 = Math.floor(Math.random() * Times.length);
    do{
        indice2 = Math.floor(Math.random() * Times.length);
    } while (indice2 === indice1);

    //Atualiza cartão 1
    cartao1.querySelector("img").src = Times[indice1].imagem;
    cartao1.querySelector("p").textContent = Times[indice1].nome;

    //Atualiza cartão 2
    cartao2.querySelector("img").src = Times[indice2].imagem;
    cartao2.querySelector("p").textContent = Times[indice2].nome;

    //Esconde o resultado da rodada anterior
    resultado.style.display = "none";

    //Habilita os cliques nos cartões
    cartao1.style.pointerEvents = "auto";
    cartao2.style.pointerEvents = "auto";

    //Registra o voto e mostra o placar por 3 segundos
    function votar(indiceVencedor){
        votos[indiceVencedor]++;
        
    //Desabilia cliques enquanto enquanto o resultado aparece
    
    //Aguarda 3 segundos e sorteia o próximo par
    let segundos = 3;
    avisoProx.textContent = `Próxima dupla em ${segundos}s...`;

    const contagem = setInterval(() =>{
        segundos--;
        if(segundos > 0){
            avisoProx.textContent = `Próxima dupla em ${segundos}s...`;
        }else{
            clearInterval(contagem);
            sortearPar();
            }
        }, 1000 )
    }

    //Mostra o placar com barras de progresso
    function mostrarResultado(){
        const totalVotos = votos.reduce((soma, v) => soma + v, 0);

        barras.innerHTML = "";

        Times.forEach((time, i) => {
            const percentual = totalVotos > 0 ? (votos[i] / totalVotos) * 100 : 0;

            const item = document.createElement("div");
            item.classList.add("barra-item");

            item.innerHTML = `
            <span class="nome>${time.nome}</span>
            <div class="barra-fundo">
                <div class="barra-preenchida" style="width: ${percentual}%"></div>
            <div>
            <span class="votos">${votos[i]}</span>
            `;
            barras.appendChild(item);
        });
        resultado.style.display = "block";
    }
    sortearPar();//inicia o jogo quando a pagina carregar
}
