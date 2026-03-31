let btnCadastrar = document.getElementById("btnCadastrar")
let nome = document.getElementById("nome");
let email = document.getElementById("email");
let idade = document.getElementById("idade");
let telefone = document.getElementById("telefone");
let cpf = document.getElementById("cpf");

let p = document.createElement("p");
p.id = "mensagem";
document.body.appendChild(p);

document.getElementById("btnCadastrar").addEventListener("click", (event) => {
  // evitar o recarregamento da página
  event.preventDefault();
  let mensagem = document.getElementById("mensagem");

  // condição
  if (
    nome.value === "" ||
    email.value === "" ||
    idade.value === "" ||
    telefone.value === "" ||
    cpf.value === ""
  ) {
    mensagem.innerText = "Preencha todos os campos!";
    mensagem.style.color = "red";
  } else {
    mensagem.innerText = "Cadastro realizado com sucesso!!!";
    mensagem.style.color = "green";

    addConvidado();
  }


});

function addConvidado(){
    let texto1 = nome.value.trim();
    let texto2 = email.value.trim();
    let texto3 = idade.value.trim();
    let texto4 = telefone.value.trim();
    let texto5 = cpf.value.trim();
    // verificar se a tarefa não está vazia
    if (texto1=="" || texto2=="" || texto3=="" || texto4=="" || texto5==""){
        return;
    }
    // se não estiver vazia --> não precisa do else, vai continuar o código se texto1 != vazio
    let li = document.createElement("li"); // criação de um list item
    li.innerHTML = `${texto1} | ${texto2} | ${texto3} | ${texto4} | ${texto5} `+'<button onclick="removerConvidado(this)" class="btnRemove">Remover</button>'
    // adicionar o li => ul
    let ul = document.getElementById("lista");
    ul.appendChild(li); // adicionando o li a ul via hierarquia
    // limpa o campo do input
};

function removerConvidado(botao) {
  botao.parentElement.remove(); // remove a tarefa da lista
}

let chave = document.createElement("input");
chave.type = "checkbox";
chave.id = "darkmode";
chave.style.position = "fixed";
chave.style.top = "10px";
chave.style.right = "10px";

document.body.appendChild(chave); // add chave ao body

// criando evento para chave
chave.addEventListener("change", () => {
  document.body.classList.toggle("darkMode");
});

document.addEventListener("keydown", (event) => {

    if (event.key === 'Escape'){
        nome.value = "";
        email.value = "";
        idade.value = "";
        telefone.value = "";
        cpf.value = "";
    }
})
