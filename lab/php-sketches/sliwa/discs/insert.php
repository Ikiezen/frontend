<?php
$collection = (new MongoDB\Client)->test->Records;
$collection->insertOne([
  'album' => $_POST['album'],
  'band' => $_POST['band'],
  'genre' => $_POST['genre'],
  'year' => (int)$_POST['year']
]); // Inserts document[2][6]
?>