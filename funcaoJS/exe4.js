function cadastroInicial(funcionarios) {
    funcionarios.push({ nome: "Hugo", cargo: "Gerente", salario: 1000 })
    funcionarios.push({ nome: "Sofia", cargo: "Coordenadora", salario: 8000 })
    funcionarios.push({ nome: "Yasmim", cargo: "Especialista", salario: 6000 })
    funcionarios.push({ nome: "Arthur", cargo: "Analista Senior", salario: 5000 })
}
function cadastraNovo(funcionarios) {
    funcionarios.push({
        nome: prompt(`Informe nome do funcionário`),
        cargo: prompt(`Informe o cargo do funcionário`),
        salario: Number(prompt(`Informe o salário do funcionário`))
    })
}

function listarNomes(funcionarios){
    for (let i = 0; i < funcionarios.length; i++) {
        console.log(funcionarios[i].nome)
    }
}
function aumentarSalario(funcionarios){
      for (let funcionario of funcionarios) {
        funcionario.salario += funcionario.salario * 0.1
    }
}
function buscaSalario(funcionarios){
    for (let i = 0; i < funcionarios.length; i++) {
        nomeBusca = prompt(`Informe um nome para consulta: `)
        if(nomeBusca == funcionarios[i].nome){
            alert(funcionarios[i].salario)
        }
        else{
            alert(`Funcionário não encontrado!`)
        }
    }
}
function atualizaCargo(funcionarios){
    novoFunc = prompt(`Digite o nome do funcionário: `)
    novoCarg = prompt(`Digite o novo cargo: `)
    for(let funcionario of funcionarios){
        if(funcionario.nome == novoFunc){
            funcionario.cargo = novoCarg
        }
    }
}
function removeFuncionario(funcionarios, nome){
    for(let i=0;i<funcionarios.length;i++){
        if (funcionarios[i].nome == nome){ // achei
            funcionarios.splice(i, 1) // removeu
            return // sai da função
        }
    }
    alert('Funcionário não encontrado')
}
function exibeMedia(funcionarios){
  let soma = 0
  let media = 0
  for(let i = 0; i < funcionarios.length; i++){
    soma += funcionarios[i].salario
  }
  media = soma/funcionarios.length
  alert(`A média de salário é ${media}`)
  return media
}
function abaixoMedia(funcionarios){
    let media = exibeMedia(funcionarios)
    if(funcionarios.salario < media){
        funcionarios.cargo = "Analista Senior"
        funcionarios.salario += funcionarios.salario * 0.15
    }
}
function main() {
    let vetor = []
    cadastroInicial(vetor)
    let opcao
    do {
        opcao = Number(prompt(`\nDigite 1. Cadastrar novo funcionário \n2. Lista nomes \n3. Aumentar salário de todos em 10% \n4.Buscar salário pelo nome \n5.Atualizar cargo de um funcionário \n6.Remover funcionário pelo nome \n7.Exibir média salarial da empresa \n8.Abaixo Média \n9.Maior Salário \n10.Sair`))
        switch(opcao){
            case 1: cadastraNovo(vetor); break;
            case 2: listarNomes(vetor); break;
            case 3: aumentarSalario(vetor); break;
            case 4: buscaSalario(vetor); break;
            case 5: atualizaCargo(vetor); break;
            case 6: let nomeRemove = prompt(`Informe nome do funcionário para remoção`)
                    removeFuncionario(vetor, nomeRemove);
                    break;
            case 7: exibeMedia(vetor); break;
            case 8: abaixoMedia(vetor); break;
            case 9: maiorSalario(vetor); break;
            case 10: alert('Programa encerrado'); break;
            default: alert('Opção inválida'); break;
        }
    }
    while (opcao != 7);
    console.log(vetor)
}
main()


        