<!DOCTYPE html>
<html lang="en">

<head>
  <?php
  date_default_timezone_set('Europe/Warsaw');
  ?>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="styles/style.css">
  <title>LAB05</title>
</head>

<body>
  <div class="container">

    <a href="../"><</a>

    <h3 class="greeting"></h3>
    <br>

    <h1>Current Time: <span class="timestamp"></span></h1>

    <h4 class="timezone">Timezone: <?= date_default_timezone_get(); ?></h4><br>
  </div>

  <script src="https://code.jquery.com/jquery-3.6.0.js" integrity="sha256-H+K7U5CnXl1h5ywQfKtSj8PCmoN9aaq30gDh27Xc0jk=" crossorigin="anonymous"></script>
  <script>
    $(document).ready(function() {
      timestamp();
      setInterval(timestamp, 1000);
    });
    $(document).ready(function() {
      greeting();
      setInterval(greeting, 1000 * 3600);
    });

    function timestamp() {
      $.ajax({
        url: './helpers/timestamp.php',
        success: function(data) {
          $('.timestamp').html(data);
        },
      });
    }

    greeting = () => {
      $.ajax({
        url: './helpers/greeting.php',
        success: (data) => {
          $('.greeting').html(data);
        }
      })
    }
  </script>

</body>

</html>