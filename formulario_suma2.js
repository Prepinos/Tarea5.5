//funcion para sumar con js
function sumar(){
    //agarras las variables del html
    var num1=document.getElementById("num1").value;
    var num2=document.getElementById("num2").value;
    //conectas java con php en segundo plano
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange= function() {
        if(this.readyState === 4 && this.status === 200) {
            //si se reciben los datos correctamente, mostramos el resultado
            document.getElementById("resultado").innerHTML = 
                    "El resultado es: " + this.responseText;
        }
    };
    //envias los datos y esperas respuesta
    xhttp.open("GET","formulario_suma3.php?num1=" +num1+ "&num2=" +num2,true);
    xhttp.send();

    //alternativa con post
    /*
        xhttp.open("POST", "formulario_suma2.php", true);
        xhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhttp.send("num1=" + num1 + "&num2=" + num2);
     */
}