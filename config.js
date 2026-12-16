const GAME_CONFIG = {
  meta: {
    team: 18,
    title: "Терминатор Т-1000",
    difficulty: 5
  },
  rules: {
    initialEnergy: 100,
    maxEnergy: 100,
    initialLives: 3,
    successDelta: 10,
    errorDelta: -10,
    tickMs: 50
  },
  player: {
    icon: "🤖",
    startX: 6,
    stepX: 3.5,
    jumpHeight: 82,
    jumpDurationTicks: 15,
    shootCooldownTicks: 6,
    hammerCooldownTicks: 16,
    hammerRangePercent: 18,
    hammerDamage: 3
  },
  combat: {
    projectileIcon: "⚡",
    projectileSpeed: 5.5,
    projectileDamage: 1
  },
  entities: {
    bonusIcon: "🔋",
    terminatorIcon: "🦾",
    robocopEnemyIcon: "🚔",
    bossIcon: "🦖"
  },
  audio: {
    stepMs: 135,
    musicVolume: 0.16,
    sfxVolume: 0.22
  },
  levels: [
    {
      id: 1,
      name: "1. ГОРОД",
      banner: "УРОВЕНЬ 1: НОЧНОЙ ГОРОД",
      bgClass: "level-city",
      pits: [
        { start: 34, end: 42 },
        { start: 68, end: 76 }
      ],
      bonuses: [
        { x: 26 },
        { x: 60 }
      ],
      enemies: [
        { type: "terminator", x: 48, hp: 1, speed: 0.75, dir: -1 },
        { type: "robot", x: 84, hp: 2, speed: 0.95, dir: -1 }
      ]
    },
    {
      id: 2,
      name: "2. ДОРОГА",
      banner: "УРОВЕНЬ 2: ШОССЕ ТЕРМИНАТОРОВ",
      bgClass: "level-road",
      pits: [
        { start: 28, end: 37 },
        { start: 58, end: 67 }
      ],
      bonuses: [
        { x: 47 },
        { x: 78 }
      ],
      enemies: [
        { type: "robot", x: 44, hp: 2, speed: 1.05, dir: -1 },
        { type: "terminator", x: 73, hp: 1, speed: 1.15, dir: -1 },
        { type: "robot", x: 90, hp: 2, speed: 1.1, dir: -1 }
      ]
    },
    {
      id: 3,
      name: "3. СТОЯНКА",
      banner: "УРОВЕНЬ 3: ПОДЗЕМНАЯ СТОЯНКА",
      bgClass: "level-parking",
      pits: [
        { start: 25, end: 33 },
        { start: 52, end: 61 },
        { start: 77, end: 84 }
      ],
      bonuses: [
        { x: 41 },
        { x: 69 }
      ],
      enemies: [
        { type: "terminator", x: 38, hp: 2, speed: 1.2, dir: -1 },
        { type: "robot", x: 65, hp: 2, speed: 1.25, dir: -1 },
        { type: "robot", x: 91, hp: 3, speed: 1.15, dir: -1 }
      ]
    },
    {
      id: 4,
      name: "4. БОСС",
      banner: "ФИНАЛ: ДРАКА С МЕГА-БОССОМ",
      bgClass: "level-boss",
      pits: [
        { start: 44, end: 52 }
      ],
      bonuses: [
        { x: 22 },
        { x: 76 }
      ],
      enemies: [
        { type: "boss", x: 82, hp: 10, speed: 1.1, dir: -1 }
      ]
    }
  ]
};
