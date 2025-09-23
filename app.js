let amigos = [];
const MAX = 5;

function agregarAmigo() {
  let input = document.getElementById("amigo");
  let nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }
  if (amigos.includes(nombre)) {
    alert("Ese nombre ya fue ingresado.");
    return;
  }
  if (amigos.length >= MAX) {
    alert("Ya ha ingresado el máximo de " + MAX + " amigos.");
    document.getElementById("btnAgregar").disabled = true;
    return;
  }

  amigos.push(nombre);
  input.value = "";
  mostrarLista();
}

function mostrarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";
  for (let i = 0; i < amigos.length; i++) {
    lista.innerHTML += "<li>" + amigos[i] + "</li>";
  }
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert("No hay amigos en la lista para sortear.");
    return;
  }
  let indice = Math.floor(Math.random() * amigos.length);
  document.getElementById("resultado").innerHTML = 
    "Tu amigo secreto es: " + amigos[indice];
}
