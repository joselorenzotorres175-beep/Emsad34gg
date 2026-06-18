const formulario = document.getElementById("FGabi");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const correo = document.getElementById("correo").value;
    const asunto = document.getElementById("asunto").value;
    const mensaje = document.getElementById("mensaje").value;

    ("Nombre: " + nombre + "Apellido: " + apellido + "Correo: " + correo + "Asunto: " + asunto + "Mensaje: " + mensaje);

    if(nombre.length < 3){
        alert("El nombre debe tener al menos 3 caracteres");
        return;
    }

    if(apellido.length < 3){
        alert("El apellido debe tener al menos 3 caracteres");
        return;
    }

    if(!correo.includes("@") || !correo.includes(".")){
        alert("El correo no es valido");
        return;
    }

    if(asunto === ""){
        alert("El asunto no puede estar vacío");
        return;
    }
    
    if(mensaje.length < 40){
        alert("El mensaje debe tener al menos 40 caracteres")
        return;
    }

    //si todo esta correcto
    alert("Formulario enviado correctamente");

    formulario.reset();
});
