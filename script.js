window.addEventListener("load", function() {
    alert("Bem-vindo à ByteLab!");
});

const botao = document.querySelector(".btn");
if (botao){
    botao.addEventListener("click", function () {
        window.location.href ="servicos.html";
     });
}

const formulario = document.getElementById("formulario");
if(formulario){
    formulario.addEventListener("submit",  function (event){
        event.preventDefault();
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const assunto= document.getElementById("assunto").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();
        if(nome ==="" || email ==="" || assunto === "" || mensagem === ""){
            alert("Por favor, preencha todos os campos.");
            return;
        }
        if(!email.includes("@")){
            alert("Digite um e-mail válido.");
            return;
        }

        alert("Mensagem enviada com sucesso!");
        formulario.reset();
    });
}