// 遊戲變數
let playerRadius = 20;
let playerX, playerY;
let score = 0;
let gameOver = false;
let enemies = [];
let enemySpawnRate = 0.02;  // 每幀 2% 機率生成敵人
let trails = [];  // 存儲痕跡的陣列

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(240);  // 設定初始背景顏色
  playerX = width / 2;
  playerY = height - 50;
}

function draw() {
  // 不要每幀清空背景，這樣痕跡才能保留
  background(240, 15);  // 非常淡的背景刷新，保留痕跡
  
  if (gameOver) {
    // 遊戲結束畫面
    fill(0);
    textSize(60);
    textAlign(CENTER, CENTER);
    text("遊戲結束", width / 2, height / 2 - 60);
    
    textSize(40);
    text("最終分數: " + score, width / 2, height / 2 + 20);
    
    textSize(24);
    text("按任意鍵重新開始", width / 2, height / 2 + 100);
  } else {
    // 遊戲進行中
    
    // 更新玩家位置（跟隨滑鼠）
    playerX = mouseX;
    playerY = mouseY;
    
    // 繪製所有痕跡圓形
    for (let i = 0; i < trails.length; i++) {
      let trail = trails[i];
      fill(trail.r, trail.g, trail.b, trail.alpha);  // 使用隨機顏色
      noStroke();
      circle(trail.x, trail.y, trail.size);
      
      // 讓痕跡漸漸消失
      trail.alpha -= 3;
      
      // 移除完全消失的痕跡
      if (trail.alpha < 0) {
        trails.splice(i, 1);
        i--;
      }
    }
    
    // 繪製玩家（藍色圓）
    fill(100, 150, 255);
    noStroke();
    circle(playerX, playerY, playerRadius * 2);
    
    // 生成敵人
    if (random() < enemySpawnRate) {
      let enemySize = random(15, 35);
      let enemySpeed = random(2, 6);
      enemies.push({
        x: random(enemySize, width - enemySize),
        y: -enemySize,
        size: enemySize,
        speed: enemySpeed
      });
    }
    
    // 更新和繪製敵人
    for (let i = enemies.length - 1; i >= 0; i--) {
      let enemy = enemies[i];
      
      // 移動敵人
      enemy.y += enemy.speed;
      
      // 繪製敵人（紅色圓）
      fill(255, 100, 100);
      noStroke();
      circle(enemy.x, enemy.y, enemy.size * 2);
      
      // 檢測碰撞
      let distance = dist(playerX, playerY, enemy.x, enemy.y);
      if (distance < playerRadius + enemy.size) {
        gameOver = true;
      }
      
      // 檢測敵人是否超出螢幕
      if (enemy.y > height) {
        enemies.splice(i, 1);
        score++;  // 成功躲過一個敵人，加 1 分
      }
    }
    
    // 顯示分數
    fill(0);
    textSize(32);
    textAlign(LEFT);
    text("分數: " + score, 20, 40);
  }
}

// 當滑鼠移動時，添加痕跡（跑馬燈效果）
function mouseMoved() {
  if (!gameOver) {
    trails.push({
      x: mouseX,
      y: mouseY,
      size: 30,
      alpha: 200,  // 初始透明度
      r: random(100, 255),  // 隨機紅色
      g: random(100, 255),  // 隨機綠色
      b: random(100, 255)   // 隨機藍色
    });
  }
}

// 重新開始遊戲
function keyPressed() {
  if (gameOver) {
    score = 0;
    gameOver = false;
    enemies = [];
    trails = [];
    background(240);  // 清空痕跡
  }
}

// 視窗改變大小時調整畫布
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
