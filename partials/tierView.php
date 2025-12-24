<?php
$tier = $raidTier[$activeTierKey];

/**
 * Class order for sorting
 */
$classOrder = [
    'lock'   => 1,
    'mage'   => 2,
    'priest' => 3,

    'druid'  => 4,
    'rogue'  => 5,
    'monk'   => 6,
    'dh'     => 7,

    'hunter' => 8,
    'sham'   => 9,
    'evoker' => 10,

    'warr'   => 11,
    'pala'   => 12,
    'dk'     => 13,
];

/**
 * Normalize roster for sorting
 */
$normalizedRoster = [];

foreach ($tier['roster'] as $playerId => $pieces) {
    $normalizedRoster[] = [
        'playerId' => $playerId,
        'class'    => $players[$playerId]['class'],
        'pieces'   => $pieces,
    ];
}

usort($normalizedRoster, function ($a, $b) use ($classOrder) {
    return ($classOrder[$a['class']] ?? 999)
        <=> ($classOrder[$b['class']] ?? 999);
});

/**
 * Armor group definitions
 */
$armorGroups = [
    'Cloth'   => ['lock', 'mage', 'priest'],
    'Leather' => ['druid', 'monk', 'rogue', 'dh'],
    'Mail'    => ['hunter', 'sham', 'evoker'],
    'Plate'   => ['dk', 'pala', 'warr'],
];

$classToArmor = [];
foreach ($armorGroups as $armor => $classes) {
    foreach ($classes as $class) {
        $classToArmor[$class] = $armor;
    }
}

/**
 * Rendering state
 */
$currentArmor = null;
$columnToggle = 1;
?>

<main id="<?= $tier['name'] ?>Main">
    <h1><?= $tier['name'] ?></h1>
    <h2 class="subHeaderText">Patch <?= $tier['patch'] ?> Tier Sets</h2>

    <div class="wrapper">
        <ul class="testGrid">

            <?php foreach ($normalizedRoster as $entry): ?>
                <?php
                    $playerId = $entry['playerId'];
                    $pieces   = $entry['pieces'];
                    $p        = $players[$playerId];

                    $armor = $classToArmor[$p['class']] ?? 'Other';

                    // Insert header when armor group changes
                    if ($armor !== $currentArmor) {
                        echo "<li class='armorHeader'><h3>{$armor}</h3></li>";
                        $currentArmor = $armor;
                        $columnToggle = 1;
                    }

                    // Decide column for THIS player
                    $columnClass = $columnToggle === 1 ? 'col-left' : 'col-right';
                    $columnToggle = $columnToggle === 1 ? 2 : 1;

                    /**
                     * COUNT EMPTY TIER PIECES
                     */
                    $emptyCount = 0;
                    foreach ($pieces as $difficulty) {
                        if ($difficulty === '') {
                            $emptyCount++;
                        }
                    }

                    /**
                     * Decide gear outline class
                     */
                    $gearClass = '';
                    if ($emptyCount === 3 || $emptyCount === 2) {
                        $gearClass = 'gear--two';
                    } elseif ($emptyCount === 1 || $emptyCount === 0) {
                        $gearClass = 'gear--four';
                    }
                ?>

                <li class="listChild <?= $columnClass ?>">
                    <a href="https://worldofwarcraft.com/en-gb/character/eu/<?= $p['realm'] ?>/<?= $p['name'] ?>" target="_blank">
                        <p class="class <?= $p['class'] ?>"><?= $p['nick'] ?></p>
                    </a>

                    <ul class="gear <?= $gearClass ?>">
                        <?php foreach ($pieces as $slot => $difficulty): ?>
                            <?php
                                if (!$difficulty) {
                                    $img = "./assets/media/{$slot}Empty.png";
                                    $title = "No {$slot}";
                                } else {
                                    $img = "./assets/media/{$difficulty}{$slot}{$tier['expansion']}.png";
                                    $title = ucfirst($difficulty) . " {$slot}";
                                }
                            ?>
                            <li>
                                <img src="<?= $img ?>" title="<?= $title ?>">
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </li>

            <?php endforeach; ?>
        </ul>
    </div>
</main>
