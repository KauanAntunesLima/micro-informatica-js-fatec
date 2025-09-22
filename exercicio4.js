let idadeUsuario = prompt("Qual a sua idade?");

if (idadeUsuario >= 18) {
  alert("Você pode tirar a CNH!");
} else {
  let anosFaltando = 18 - idadeUsuario;
  alert(`Faltam ${anosFaltando} anos para você poder tirar a CNH.`);
}
