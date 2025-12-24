<?php
    $bodyID = 'indexBody';
    $showToHomePage = false;
    require 'partials/header.php';
?>
<body id="indexBody">
    <h1 id="indexTitle">Proper Guild Name<br>Tier Set Visualizer</h1>
    <aside class="subHeader">
        <h2 class="subHeaderText">Please select a raid tier below</h2>
    </aside>

    <main id="indexMain">
    <?php 
        require 'partials/tierOverview.php'
    ?>
    </main>
    <?php 
        require 'partials/footer.php';
    ?>
</body>
