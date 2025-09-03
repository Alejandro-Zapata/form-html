document.addEventListener("DOMContentLoaded", () => {});

function formulario() {
  let nombre = document.getElementById("name").value.trim();
  let correo = document.getElementById("email").value.trim();
  let grado = document.getElementById("grado").value;

  let checkboxes = document.querySelectorAll('input[name="gusta"]:checked');
  let like = [];
  checkboxes.forEach((checkbox) => {
    like.push(checkbox.value);
  });

  if (nombre === "" || correo === "" || grado === "#" || like.length === 0) {
    Swal.fire({
      title: "Error",
      text: "Por favor completa todos los campos correctamente.",
      icon: "error",
    });
    return;
  }

  let mensaje = "";
  switch (grado) {
    case "#":
      mensaje = "Seleccione un grado válido";
      break;
    case "4":
    case "5":
    case "6":
      mensaje = `Usted se encuentra en el grado ${grado}°`;
      break;
    default:
      mensaje = "Grado no válido";
  }

  let respuesta = `
        Su registro ha sido exitoso.    
        <br><br><br>
        Su nombre es ${nombre}.
        <br><br>
        Su correo es ${correo}.
        <br><br>
        ${mensaje}
        <br><br>
        Te gusta ${like.join(" , ")}.
        <br><br>
        Este fue tu comentario:<br>
        <br>${document.getElementById("mensaje").value}
    `;

  // Mostrar confirmación con SweetAlert
  Swal.fire({
    title: "¿Está segur@ que los datos son correctos?",
    text: "¡No podrás revertir esto!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Si, confirmo la información!",
  }).then((result) => {
    if (result.isConfirmed) {
      
      document.getElementById("respuesta").innerHTML = respuesta;
      Swal.fire({
        title: "Aprobado",
        html: respuesta,
        text: (document.getElementById("respuesta").innerHTML = respuesta),

        icon: "success",
      });
    }
  });
}
