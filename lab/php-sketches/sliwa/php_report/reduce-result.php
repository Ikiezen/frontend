
<?php 

function sum($acc, $current) {
    $acc += $current;
    return $acc;
}

$l = range(1,10);
$r = array_reduce($l, 'sum');

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="styles/style.css">
    <title>Document</title>
</head>
<body>
    <div class="container">

    <a href="../"> < </a>
    <span>Sum of 0..10 is equal to: <?php echo $r?></span>
    </div>
</body>
</html>
