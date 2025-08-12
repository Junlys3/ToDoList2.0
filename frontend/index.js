let taskInput = document.getElementById('taskInput');
let taskInputValue = document.getElementById('taskInput').value;
let taskButton = document.getElementById('taskButton');

let grid; // variavel global para o GridStack, sem isso o list do botão não funciona


taskButton.addEventListener('click', function() {
let taskInputValue = document.getElementById('taskInput').value; // pegando o valor do input de tarefa, já que o valor do input é atualizado a cada click no botão, se eu deixar fora da função ele só pega o valor do input quando a página é carregada, e não quando o botão é clicado
 if(taskInputValue == ""){
    alert("Por favor, insira uma tarefa.");
 }else{


   let task = document.createElement('div'); // para adicionar no .addWidget um elemento doom esse elemento deve seguir a estrutura do gridstack, caso contrario ele não será adicionado
    task.className = "grid-stack-item";  // ESSENCIAL: essa classe identifica o widget pro GridStack
    task.setAttribute('gs-w', '3');
    task.setAttribute('gs-h', '1'); // ou outro valor que quiser

    const content = document.createElement('div');
    content.className = "grid-stack-item-content bg-blue-500 text-white p-2 rounded shadow flex items-center"; //adiciona a classe de conteúdo ao widget, necessario para o GridStack
    content.innerHTML = taskInputValue;
    const deletenteContent = document.createElement('button');
    deletenteContent.className = "bg-red-500 text-white p-1 rounded ml-2"; // classe do botão de deletar
    deletenteContent.innerHTML = "Deletar"; // texto do botão de deletar
    deletenteContent.classList.add = "bg-red-500 text-white p-1 rounded ml-auto" // posiciona o botão de deletar no final do widget
    deletenteContent.addEventListener('click', function() {
        if(confirm("Você tem certeza que deseja deletar essa tarefa?")) { // exibe mensagem de confirmação antes de deletar
            task.remove(); // remove o widget do DOM, se refere ao elemento task que foi criado, caso tenha mais de um widget, ele só remove o que foi clicado, devida a cada vez que clica em criar um widget, ele cria uma nova variável task, e não sobrescreve a anterior
        }
        grid.removeWidget(task); // remove o widget do GridStack  
    });



   task.appendChild(content); // content é o .grid-stack-item-content
  content.appendChild(deletenteContent); // botão dentro do content // adiciona o botão de deletar ao widget

    grid.addWidget(task);
 }

 

})


document.addEventListener('DOMContentLoaded', () => {
  // Inicializa o GridStack com opções padrão
    grid = GridStack.init({ // Atribui a grid a uma variável global para uso posterior, caso eu faça let grid aqui dentro sera como ter criado uma nova variável local, e não a global que eu quero assim o botão não funcionaria
     resizable: {
       handles: 'e,se,s,sw,w',
     },
     margin: 2,

  })



 
});


