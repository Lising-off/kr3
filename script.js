// рыцарь и орк 
let hero = {
    name: 'Рыцарь',
    health: 100,
    maxHealth: 100,
    attack: 12,
    armor: 2,
    defend: false
};

let enemy = {
    name: 'Орк',
    health: 120,
    maxHealth: 120,
    attack: 6,
    armor: 0,
    defend: false
};

// получаем элементы
const heroFill = document.getElementById('heroFill');
const enemyFill = document.getElementById('enemyFill');
const heroHpSpan = document.getElementById('heroHp');
const enemyHpSpan = document.getElementById('enemyHp');
const logBox = document.getElementById('logBox');

function addLog(msg) {
    console.log(msg);
    let p = document.createElement('div');
    p.textContent = msg;
    logBox.appendChild(p);
    logBox.scrollTop = logBox.scrollHeight;
}

function updateUI() {
    let heroPercent = (hero.health / hero.maxHealth) * 100;
    let enemyPercent = (enemy.health / enemy.maxHealth) * 100;
    heroFill.style.width = heroPercent + '%';
    enemyFill.style.width = enemyPercent + '%';
    heroHpSpan.textContent = hero.health;
    enemyHpSpan.textContent = enemy.health;
}

function calcDamage(attacker, defender) {
    let base = attacker.attack;
    let rnd = Math.floor(Math.random() * 5) - 2; // -2..+2
    let dmg = base + rnd;
    
    if (Math.random() < 0.1) {
        addLog(attacker.name + " промахивается! Урон 0");
        return 0;
    }
    if (Math.random() < 0.2) {
        dmg = Math.floor(dmg * 1.8);
        addLog("🔥 КРИТ! " + attacker.name + " бьёт с силой!");
    }
    if (dmg < 1) dmg = 1;
    
    let finalDmg = dmg - defender.armor;
    if (finalDmg < 1) finalDmg = 1;
    
    if (defender.defend) {
        finalDmg = Math.floor(finalDmg / 2);
        addLog(defender.name + " защищается, урон вдвое меньше!");
        defender.defend = false;
    }
    return finalDmg;
}

function doAttack(attacker, defender) {
    let dmg = calcDamage(attacker, defender);
    defender.health -= dmg;
    if (defender.health < 0) defender.health = 0;
    addLog(attacker.name + " наносит " + dmg + " урона " + defender.name + ". Осталось здоровья: " + defender.health);
    updateUI();
}

function heroTurn() {
    if (enemy.health <= 0) return false;
    let action = prompt("Ваш ход! ❤️ герой " + hero.health + " | враг " + enemy.health + "\n1 - Атаковать\n2 - Защититься");
    if (action === "2") {
        hero.defend = true;
        addLog("🛡️ " + hero.name + " готовится защищаться!");
    } else {
        doAttack(hero, enemy);
    }
    if (enemy.health <= 0) return true;
    return false;
}

function enemyTurn() {
    if (hero.health <= 0) return;
    doAttack(enemy, hero);
}

function startBattle() {
    hero.health = hero.maxHealth;
    enemy.health = enemy.maxHealth;
    hero.defend = false;
    enemy.defend = false;
    updateUI();
    logBox.innerHTML = "";
    addLog("⚔️ НАЧАЛО БИТВЫ! ⚔️");
    addLog(hero.name + " vs " + enemy.name);
    
    while (hero.health > 0 && enemy.health > 0) {
        let enemyDied = heroTurn();
        if (enemyDied) break;
        if (hero.health <= 0) break;
        
        enemyTurn();
        if (hero.health <= 0) break;
        addLog("----- следующий раунд -----");
    }
    
    if (hero.health <= 0) {
        addLog("💀 ПОБЕДИЛ " + enemy.name + "! 💀");
        alert("Орк убил рыцаря... Поражение!");
    } else if (enemy.health <= 0) {
        addLog("🏆 ПОБЕДИЛ " + hero.name + "! 🏆");
        alert("Победа! Рыцарь поверг орка!");
    }
}

document.getElementById('startBtn').addEventListener('click', startBattle);