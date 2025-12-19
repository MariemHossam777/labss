<?php
require 'connect.php';

$name=trim($_POST['name'] ?? '');
$email=trim($_POST['email'] ?? '');
$massege=trim($_POST['massege'] ?? '');

try{
    $stmt=$pdo->prepare("INSERT INTO user (name , email, massege) VALUES(:name,:email,:massege)");
    $stmt->execute([':name'=>$name,':email'=>$email,':massege'=>$massege]);
    echo 'success';
}catch(PDOException $e){
    echo"database error:" .$e->getMessage();
}






?>