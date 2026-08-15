const btn = document.querySelector('.button-add-task');
const txt = document.querySelector('.input-task'); 
const listComplet = document.querySelector('.list-task');


let myListItens = []


function addNewTarefa (){

    if(txt.value){
        myListItens.push({
        txt: txt.value,
        concluida: false
    });
    }else{
        alert('favor digite uma nova tarefa!');
    }


    



    txt.value = '';
    mostrarTarefas()
}

function mostrarTarefas (){
    let newLi =  '';

    myListItens.forEach((item, index) =>{
        newLi = newLi + `
        
        <li class="task  ${item.concluida && "done"}">
          <img src="img/checked.png" alt="checked-na-tarefa" onclick="concluirTarefa(${index})" />
          <p>${item.txt}</p>
          <img src="img/trash.png" alt="trash-na-tarefa" onclick="deletarIten(${index})" />
        </li>
        
        
        `
    } )

    listComplet.innerHTML = newLi;

    localStorage.setItem('list', JSON.stringify(myListItens) );
}


function concluirTarefa(index){
    myListItens[index].concluida = !myListItens[index].concluida;

    mostrarTarefas();
}

function deletarIten(index){
    myListItens.splice(index, 1);

    mostrarTarefas();
}


function recarregarItens() {
    const tarefasLocalStorage = localStorage.getItem('list');

    if(tarefasLocalStorage){
        myListItens = JSON.parse(tarefasLocalStorage);
    }
    
    mostrarTarefas();
}


recarregarItens();
btn.addEventListener('click', addNewTarefa)