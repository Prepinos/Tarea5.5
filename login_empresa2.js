function preguntar(){

    //creas una conexion javascript con php para recibir unos datos en segundo plano
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange= function() {
        if(this.readyState === 4 && this.status === 200) {
            //llegada de datos
            var datos = JSON.parse(this.responseText);
            //comprobacion con alert
            if (datos.length > 0) {
                alert("todo correcto");
            } else {
                alert("error: contraseña incorrecta");
            }
        }
    };
    //envias los datos en post 
    xhttp.open("POST", "login_empresa3.php", true);
    xhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    //datos
    var usuario= document.getElementById("usuario").value;
    var clave= document.getElementById("clave").value;
    var params= "usuario=" +usuario+ "&clave=" +clave;
    xhttp.send(params);
    return false;
}