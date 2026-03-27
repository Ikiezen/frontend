<?php
require_once __DIR__ . '/vendor/autoload.php';
?>

<?php
$client = new MongoDB\Client();
$client->test->createCollection('Discs'); // Implicitly created on insert[1][5]
?>
<form method="POST" action="insert.php">
  <input name="album" placeholder="Album">
  <input name="band" placeholder="Band">
  <input name="genre" placeholder="Genre">
  <input name="year" type="number" placeholder="Year">
  <button>Add Disc</button>
</form>
