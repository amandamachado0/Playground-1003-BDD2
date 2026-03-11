use ("Escola")

// //select * from alunos
// db.getCollection("Alunos").find({})

// //select count (id) from alunos
// db.getCollection("Alunos").countDocuments({})

// //limita registros 
// db.getCollection("Alunos").find(
//     {}, //filtros (where)
//     {nome: 1,
//      email: 1,
//      matricula: 1,   ///colunas para exibir
//      _id: 0, //não quero q mostre o id
//      notas: {
//         cod_disciplina: 1,
//         nota: 1
//      } 
//     }
// )

//Filtro : somente as turmas de 2023
//select * from alunos where turma 2023
// db.getCollection("Alunos").find(
//     { "turmas.ano": 2023 },
//     { 
//         nome: 1,
//         email: 1,
//         _id: 0,
//         turmas: 1   // ✅ exibe o array completo
//     }
// )

// //Odenação com ASC e DESC
// db.getCollection("Alunos").find(
//    {},
//   {nome: 1, email: 1}
// ).sort(
//      {nome:1}
//  )

 db.getCollection("Alunos").find(
    {}, 
    {_id: 0,
        nome:1, 
        notas: {
            nota:1
        }
    }
    
 ).sort(
    {
        "notas.nota": -1
    }
 )