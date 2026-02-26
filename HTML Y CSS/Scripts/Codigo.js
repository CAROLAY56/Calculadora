const tarea=document.getElementById("TareaInput");
const agregar=document.getElementById("AgregarBtn");
const lista=document.getElementById("ListaTareas");


agregar.addEventListener("click",()=>{
    const texto=tarea.value.trim();
    if (texto !==""){
        const li=document.createElement("li");
        const span=document.createElement("span");
        span.textContent=texto;
        span.addEventListener("click",()=>{
            li.classList.toggle("completada");
        });
        li.appendChild(span);
        lista.appendChild(li);
    } else {
        console.log("La tarea no puede estar vacía");
    }
}); 