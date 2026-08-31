const perguntas = [

{
pergunta:"Você recebeu uma mensagem pedindo seu código do WhatsApp. O que fazer?",
opcoes:[
"Enviar rapidamente",
"Não enviar e verificar a situação",
"Publicar nas redes sociais"
],
correta:1
},


{
pergunta:"Qual é uma boa prática para senhas?",
opcoes:[
"Usar a mesma senha em tudo",
"Usar senha com nome e aniversário",
"Criar senhas diferentes e difíceis"
],
correta:2
},


{
pergunta:"Um banco pediu sua senha pelo WhatsApp. O que fazer?",
opcoes:[
"Informar a senha",
"Desconfiar e procurar o banco pelos canais oficiais",
"Enviar para confirmar"
],
correta:1
}

];


let atual=0;
let pontos=0;


function carregar(){

document.getElementById("pergunta").innerHTML =
"<h3>"+perguntas[atual].pergunta+"</h3>";


document.getElementById("a").innerHTML =
perguntas[atual].opcoes[0];

document.getElementById("b").innerHTML =
perguntas[atual].opcoes[1];

document.getElementById("c").innerHTML =
perguntas[atual].opcoes[2];

}


function responder(resposta){

if(resposta === perguntas[atual].correta){

pontos++;

}


atual++;


if(atual < perguntas.length){

carregar();

}

else{

document.getElementById("pergunta").innerHTML =
"Quiz finalizado!";

document.getElementById("resultado").innerHTML =
"Você acertou "+pontos+" de "+perguntas.length+" perguntas.";

document.querySelectorAll("button")
.forEach(botao=>botao.style.display="none");

}

}


carregar();
