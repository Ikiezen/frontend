<?php 
    function ud_factorial($a) {
        $time_start = microtime(true); 
        $r = 1;
        for ($i = $a; $i > 0; $i-=1) {
            $r *= $i;
        }
        $time_end = microtime(true);
        echo "Took ". $time_end-$time_start . "s\n";
        echo '<br>';
        return $r;
    }
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="styles/style.css">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body



><div class="container">
    
<a href="../"> < </a>
    
        <h1><?php echo "2! = ". ud_factorial(2); ?></h1>
    
        <h1><?php echo "5! = ". ud_factorial(5); ?></h1>
    
        <h1><?php echo "100! = ". ud_factorial(100); ?></h1>
    
        <h1><?php echo "2000! = ". ud_factorial(2000); ?></h1>
    
</div>
</body>
</html>