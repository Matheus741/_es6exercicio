const alunos = [{
  nome: "Matheus",
  nota: 8
}, {
  nome: "Andressa",
  nota: 5
}, {
  nome: "Rayane",
  nota: 7
}, {
  nome: "Thais",
  nota: 4
}, {
  nome: "Juliana",
  nota: 9
}];
function filtrarAprovados(listaAlunos) {
  return listaAlunos.filter(aluno => aluno.nota >= 6);
}
const aprovados = filtrarAprovados(alunos);
console.log("Alunos aprovados:", aprovados);