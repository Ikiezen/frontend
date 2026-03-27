<?php
$hour = intval(date("G"));
if ($hour < 12 && $hour > 6){
echo 'Good morning';}
elseif ($hour < 18) {
    echo 'Good afternoon';
}
else {
    echo 'Good evening';
}
?>
