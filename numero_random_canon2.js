//activas la funcion de cambiar la hora cada segundo
//si no pones un 'intervaloUnico', la función duplica su ejecucion cada 5 segundos hasta que el navegador se congela
//var intervaloUnico= null;
function dame_hora(){

    //creas una conexion javascript con php para recibir unos datos en segundo plano
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange= function() {
        if(this.readyState === 4 && this.status === 200) {
            //si se reciben los datos correctamente, se mete el resultado en un ID
            document.getElementById("hora").innerHTML = 
                    "numero random: " + this.responseText;
        }
    };
    //envias los datos y esperas respuesta
    xhttp.open("GET","numero_random_canon3.php",true);
    xhttp.send();
    //if (intervaloUnico === null) {
        intervaloUnico = setInterval(dame_hora, 5000);
    //}
    return false;
}
dame_hora();