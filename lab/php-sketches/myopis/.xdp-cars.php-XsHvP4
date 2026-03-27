<!DOCTYPE html>
<html lang="en">

<head>
    <link rel="stylesheet" href="/myopis/style.css">
</head>

<body>
    <form action="cars.php" method="post">
        <?php
        $cars = array("BMW", "MERCEDES", "AUDI", "MCLAREN", "PORSHE", "BUGATTI");
        function CreateCheckbox($arr)
        {
            $iname =  "cars[]";
            foreach ($arr as $el)
            {
                echo "$el:<input type = checkbox name = $iname value = $el><br>";
            }
            echo "<br>";
        }
        ?>
        <?php CreateCheckbox($cars);
        $cars = [];  ?>
        <input type="submit">
    </form>
    <br>
    <?php $cars = $_POST["cars"];
    foreach ($cars as $car)
    {
        echo "$car\n";
    }
    ?>
</body>


</html>