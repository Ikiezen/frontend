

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
<?php 
echo "<table class='multiply' border='1'>";
echo "<thead>";

echo '<th>' . 'x';
for ($i=0; $i < 10; $i++) { 
    echo '<th>' . $i+1;
}
echo "</thead>";

echo "<tbody>";
for ($i = 1; $i <= 10; $i++) { 
    echo '<tr>';
    echo '<th>'. $i;
    for ($j = 1; $j <= 10; $j++) { 
        $result = $i * $j;  
        echo '<td>' . $result . '</td>';  
    }
    echo '</tr>';  // End the row
}
echo "</tbody>";
echo "</table>";
?>
</div>
</body>
</html>