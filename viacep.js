function buscarCEP(cep,callback){
    const url = `https://viacep.com.br/ws/${cep}/jason`;

    fetch(url)
    .then(resposta => resposta.json())
    .then(dados => callback(dados));
}

id_consultar.onclick = (botao)=> {
    botao.preventDefault(); //impede que o submit recarregue a página
    id_msg.innerText = "Consultando CEP...";

    buscarCEP(id_cep.value, (dados) => {
        id_msg.innerText = dados.localidade;
    })
}