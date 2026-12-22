//solicitud de datos
var xhttp = new XMLHttpRequest();
xhttp.onreadystatechange = function() {
    if (this.readyState ==4 && this.status == 200){

        //agarramos la respuesta y la transformamos en array
        var datos= JSON.parse(this.response);

        //preparamos la tabla
        var tabla= document.createElement("table");
        tabla.className= "decora";

        //preparamos la cabecera
        var thfila= document.createElement("tr");
        var cabecera= ["Nombre","Jefe","Presupuesto","Ciudad"];
        //preparamos los datos th uno por uno
        for (var i=0; i< cabecera.length; i++){
            var th= document.createElement("th");
            th.textContent= cabecera[i];
            thfila.appendChild(th);
        }
        //metemos la cabecera en la tabla
        tabla.appendChild(thfila);

        //preparamos las filas
        for(var i=0; i < datos.length; i++){
            var fila= document.createElement("tr");
            //preparamos los datos
            for(var j=1; j < 5; j++){
                var dato= document.createElement("td");
                //metemos los datos en su fila y vamos a la siguiente fila
                dato.textContent= datos[i][j];
                fila.appendChild(dato);
            }
            //metemos las filas en la tabla
            tabla.appendChild(fila);
        }
        //limpiamos y metemos la tabla en el contenedor
        var body= document.getElementById("principal");
        body.innerHTML= "";
        body.appendChild(tabla);
    }
};
//envio de datos
xhttp.open("GET", "departamentos_echo3.php", true);
xhttp.send();
