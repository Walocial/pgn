<?php
// tierOverview.php
?>

<nav id="raidTiersNav">
    <?php foreach ($raidTier as $key => $tier): ?>

        <?php
        $href = "/pgn/{$key}.php";

        // Banner text + class
        $bannerText = '';
        $bannerClass = '';

        if ($tier['banner'] === 'CE') {
            $bannerText = 'Cutting Edge';
            $bannerClass = 'cuttingEdge';
        } elseif ($tier['banner'] === 'HOF') {
            $bannerText = 'Hall of Fame!';
            $bannerClass = 'hallOfFame';
        }
        ?>

        <a href="<?= $href ?>"
           class="raidButton"
           id="<?= $key ?>Button"
           style="background-image: url('./assets/media/<?= $tier['image'] ?>');">

            <p class="raidButtonText"><?= htmlspecialchars($tier['name']) ?></p>
            <p class="raidButtonText">Patch <?= htmlspecialchars($tier['patch'])?></p>

            <?php if ($bannerText): ?>
                <span class="banner <?= $bannerClass ?>">
                    <?= $bannerText ?>
                </span>
            <?php endif; ?>

        </a>

    <?php endforeach; ?>
</nav>
