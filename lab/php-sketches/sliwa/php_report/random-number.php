<?php 
    $r = rand(1,100);
    $c = 0;
    
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="styles/style.css">
    <title>random_bytes</title>
</head>
<body>
    <div class="container">

<a href="../"> < </a>


    <h4 class="h4"><?php if($r <25 ) echo $r; ?></h4>

    <h3 class="h3"><?php if($r < 50 && $r > 25) echo $r;?></h3>

    <h2 class="h2"><?php if($r < 75  && $r > 50) echo $r;?></h2>

    <h1 class="h1"> <?php if($r < 100  && $r > 75) echo $r; ?></h1>
    </div>

</body>
</html>