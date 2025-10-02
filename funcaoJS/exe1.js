function maiusculas(alunos){
    for(let i =0; i < alunos.length; i++){
        alunos[i] = alunos[i].toUpperCase()
    }
}

function anonimo(alunos){
    for(let i = 0; i<alunos.length; i++){
        if(alunos[i][0] == "A"){
            alunos[i] = "Anônimo"
        }
    }
}
function mostrar(alunos){
    console.log(alunos)
}


function main(){
    alunos = ["Sofia", "Hugo", "Yasmim", "Arthur"]
    maiusculas(alunos)
    anonimo(alunos)
    mostrar(alunos)
}
main()