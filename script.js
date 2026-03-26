function agregarTarea() {
  const input = document.getElementById("inputTarea");
  const texto = input.value;

  if (texto === "") return;

  const li = document.createElement("li");
  li.textContent = texto;

  // Marcar como completada
  li.onclick = function() {
    li.style.textDecoration = "line-through";
  };

  // Botón eliminar
  const botonEliminar = document.createElement("button");
  botonEliminar.textContent = "❌";
  botonEliminar.onclick = function() {
    li.remove();
  };

  li.appendChild(botonEliminar);

  document.getElementById("listaTareas").appendChild(li);

  input.value = "";
}