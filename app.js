function abrirTela(id){

// trocar telas
document.querySelectorAll(".tela").forEach(t => {
t.classList.remove("ativa")
})

document.getElementById(id).classList.add("ativa")

// se voltou para home limpar campos
if(id === "home"){

document.querySelectorAll("textarea").forEach(campo=>{
campo.value = ""
})

document.querySelectorAll(".resultado").forEach(res=>{
res.innerText = ""
})

}

}



async function traduzir(origem,destino,inputID,resultadoID){

const texto = document.getElementById(inputID).value

const url =
"https://api.mymemory.translated.net/get?q=" +
texto +
"&langpair=" +
origem +
"|" +
destino

const resposta = await fetch(url)

const dados = await resposta.json()

document.getElementById(resultadoID).innerText =
dados.responseData.translatedText

}



function falar(resultadoID,voz){

const texto = document.getElementById(resultadoID).innerText

const fala = new SpeechSynthesisUtterance(texto)

fala.lang = voz

speechSynthesis.speak(fala)

}