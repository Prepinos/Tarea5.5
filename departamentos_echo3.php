<?php
try{
    //conexion con la base de datos
    $conexion= "mysql:dbname=empresa;host=127.0.0.1;charset=utf8";
    $usuario='root';
    $clave='';
    $db=new PDO($conexion,$usuario,$clave);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    //consulta de datos
    $consulta='select * from departamentos';
    $departamentos=$db->query($consulta);
    
    //impresion de datos
    $departamentos=iterator_to_array($departamentos);
    $departamentos=json_encode($departamentos);
    echo $departamentos;
}catch(PDOException $e){
    echo "sintaxis error: " .$e->getMessage();
}