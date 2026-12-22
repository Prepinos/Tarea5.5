<?php
try{
    //conexion con la base de datos
    $conexion= "mysql:dbname=empresa;host=127.0.0.1;charset=utf8";
    $usuario='root';
    $clave='';
    $db=new PDO($conexion,$usuario,$clave);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    //consulta de usuarios
    $consulta='select * from usuarios '
                . 'where Nombre= :usuario '
                . 'and Clave= :clave';
    $departamentos=$db->prepare($consulta);
    //buscamos el usuario con su clave
    $usuario= $_POST["usuario"]?? "";
    $clave= $_POST["clave"]?? "";
    $departamentos->execute([":usuario"=>$usuario,
                            ":clave"=>$clave]);
    //impresion de datos tipo simple array
    $departamentos=iterator_to_array($departamentos);
    $departamentos=json_encode($departamentos);
    echo $departamentos;
}catch(PDOException $e){
    echo "sintaxis error: " .$e->getMessage();
}