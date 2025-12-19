<?php
$DB_HOST='127.0.0.1';
$DB_NAME= 'mariam';
$DB_USER='root';
$DB_PASS= '';
$dsn="mysql:host=$DB_HOST;dbname=$DB_NAME;charset=utf8mb4";


$option=[PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION];
try{$pdo=new PDO($dsn,$DB_USER,$DB_PASS, $option);
}catch(PDOException $e){
	echo "<p>DATABASE connection failed: ". $e->getMessage();
}
?>