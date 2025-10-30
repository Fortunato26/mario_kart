//Declarar os Objetos => Players

const player1 = {
    nome: "Mario",  
    velocidade: 4,
    manobrabilidade: 3,
    poder: 3,
    pontos: 0
};

const player2 = {
    nome: "Luigi",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 4,
    pontos: 0
};

const player3 = {
    nome: "Peach",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 2,
    pontos: 0
};

const player4 = {
    nome: "Yoshi",
    velocidade: 2,
    manobrabilidade: 4,
    poder: 3,
    pontos: 0
};

const player5 = {
    nome: "Bowser",
    velocidade: 5,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0
};

const player6 = {
    nome: "Donkey Kong",
    velocidade: 2,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0
};

//função para rolar o dado com Math.random() -> Aleatório. O random sorteia de 0 a 1 por padrão, por isso precisamos fazer x6 para o dado
//o Math.floor é para mudar para um número inteiro. Mas como o dado não vai de 0 a 6 e sim de 1 a 6 precisamos somar mais 1 para caso de 0.  
// Usar o async é para ele não ficar sincrono, ele tem que rodar sem sincronicidade com o resto do código, rodar somente quando solicitado
// O Javvascript é sincrono ou seja ele faz tudo ao mesmo tempo, por isso precisamos do Async. Para esperar as outras funções terminarem.

async function rollDice() {
   return Math.floor(Math.random() * 6) + 1; 
};

async function getRandomBlock() {
    let random = Math.random()
    let result

    // não temos valor booleano então pode usar o true para sempre fazer o teste switch
    switch (true) {
        case random < 0.33:
            result = "RETA"
            break;
        case random < 0.66:
            result =     "CURVA"
            break;
        default:
            result = "CONFRONTO"
            break;
    }
    return result;
}

async function logRollResult(characterName, block, diceResult, attribute) {
    console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`);
    
}

//motor que faz o jogo rodar
async function playRaceEngine(character1, character2) {

    // O for vai rodar os rounds a cada volta no for.
    for(let round = 1; round <= 5; round ++){
        console.log(`🏁 Rodada ${round}`);

        //sortear bloco: colocar variável LET (valor que vareia)
        let block = await getRandomBlock()
        console.log(`Bloco: ${block}`)

        // Rolar os dados
        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        // Teste de Habilidade
        let totalTestSkill1 = 0;
        let totalTestSkill2 = 0;

        // Ao colocar 2 sinais de = é para comparar o valor.
        if (block === "RETA") {
            totalTestSkill1 = diceResult1 + character1.velocidade
            totalTestSkill2 = diceResult2 + character2.velocidade

            await logRollResult(
                character1.nome, 
                "RETA", 
                diceResult1, 
                character1.velocidade
            );

            await logRollResult(
                character2.nome, 
                "RETA", 
                diceResult2, 
                character2.velocidade
            );
    
        }

        if (block === "CURVA") {
            totalTestSkill1 = diceResult1 + character1.manobrabilidade
            totalTestSkill2 = diceResult2 + character2.manobrabilidade

            await logRollResult(
                character1.nome, 
                "CURVA", 
                diceResult1, 
                character1.manobrabilidade
            );
            await logRollResult(
                character2.nome, 
                "CURVA", 
                diceResult2, 
                character2.manobrabilidade
            );

        }
        if (block === "CONFRONTO") {
            let powerResult1 = diceResult1 + character1.poder;
            let powerResult2 = diceResult2 + character2.poder;
            
            console.log(`🥊 ${character1.nome} confrontou com ${character2.nome} 🥊`)
            
            await logRollResult(
                character1.nome, 
                "CONFRONTO", 
                diceResult1, 
                character1.poder
            );
            await logRollResult(
                character2.nome, 
                "CONFRONTO", 
                diceResult2, 
                character2.poder
            );
            
            if (powerResult1 > powerResult2 && character2.pontos > 0){
                console.log(`${character2.nome} venceu o confronto! \n${character1.nome} perdeu 1 ponto!`);
                character1.pontos--;
            }

            if (powerResult2 > powerResult1 && character1.pontos > 0){
                console.log(`${character1.nome} venceu o confronto! \n${character2.nome} perdeu 1 ponto!`);
                character2.pontos--;
            }
            //dessa forma ele exibe o log com base no ocorrido.    
            console.log(
                powerResult1 === powerResult2 
                ? "Confronto empatado! Nenhum ponto foi perdido."
                : ""
            );
            
        }


        ///verificando o vencedor da rodada
        if(totalTestSkill1 > totalTestSkill2){
            console.log(`${character1.nome} marcou 1 ponto!`);
            character1.pontos++;
        }else if(totalTestSkill2 > totalTestSkill1){
            console.log(`${character2.nome} marcou 1 ponto!`);
            character2.pontos++;
        }else{
        }
    }
    

    
}

async function declareWinner(character1,character2) {
    console.log("Resultado Final:");
    console.log(`${character1.nome}: ${character1.pontos} ponto(s)`)
    console.log(`${character2.nome}: ${character2.pontos} ponto(s)`)

    if(character1.pontos > character2.pontos)
        console.log(`\n${character1.nome} venceu a corrida! Parabéns! 🏆`);

    else if(character1.pontos < character2.pontos)
        console.log(`\n${character2.nome} venceu a corrida! Parabéns! 🏆`);

    else
        console.log(`A corrida terminou em empate!`);

}

//função auto invocavel coloca a função inteira em ( exemplo de função(){} )();
(async function main() {
    console.log(`🏁🚨 Corrida entre " + " ${player1.nome} e ${player2.nome} começando... \n`
    );

    await playRaceEngine(player1, player2);
    await declareWinner(player1,player2);
    

})();


