let perguntas=[

{
texto:"Você recebeu uma mensagem pedindo sua senha. O que fazer?",
opcoes:[
"Enviar a senha",
"Ignorar e verificar a informação",
"Compartilhar com amigos"
],
resposta:1
},


{
texto:"Qual atitude deixa uma senha mais segura?",
opcoes:[
"Usar uma senha diferente para cada conta",
"Usar apenas seu nome",
"Usar 123456"
],
resposta:0
},


{
texto:"Um desconhecido enviou um link dizendo que você ganhou um prêmio. O que fazer?",
opcoes:[
"Clicar imediatamente",
"Enviar seus dados",
"Não clicar e verificar a mensagem"
],
resposta:2
}

];


let numero=0;
let pontos=0;


function carregar(){

document.getElementById("pergunta").innerHTML =
perguntas[numero].texto;


document.getElementById("opcao0").innerHTML =
perguntas[numero].opcoes[0];


document.getElementById("opcao1").innerHTML =
perguntas[numero].opcoes[1];


document.getElementById("opcao2").innerHTML =
perguntas[numero].opcoes[2];

}


function responder(valor){


if(valor==perguntas[numero].resposta){

pontos++;

}


numero++;


if(numero < perguntas.length){

carregar();

}

else{


document.getElementById("pergunta").innerHTML=
"Quiz concluído!";


document.getElementById("resultado").innerHTML=
"Você acertou "+pontos+" de "+perguntas.length;


document.querySelectorAll("button").forEach(
b=>b.style.display="none"
);


}

}


carregar();
