// Variabel status transformasi pesawat 2D
let x, y;          // Translasi: posisi titik pusat objek
let angle = 0;     // Rotasi: sudut dalam radian
let s = 1;         // Scaling: faktor ukuran (1 = normal)
let mx = 1;        // Mirror horizontal: 1 = normal, -1 = dicerminkan (sumbu Y)
let h = 0;         // Shear horizontal: kemiringan (radian)

function setup() {
  createCanvas(800, 600);
  x = width / 2;
  y = height / 2;
}

function draw() {
  background(224, 242, 254);

  // Teks petunjuk dan status di luar push()/pop() agar tidak ikut tertransformasi
  drawInfo();

  push();
  translate(x, y);     // 1. Translasi (geser posisi)
  rotate(angle);       // 2. Rotasi (putar orientasi)
  scale(s * mx, s);    // 3. Scaling + Mirror horizontal (scale(-1, 1) saat mx = -1)
  shearX(h);           // 4. Shear horizontal (kemiringan)

  drawAirplane();
  pop();
}

function keyPressed() {
  let step = 10;

  // Translasi: W (atas), S (bawah), A (kiri), D (kanan)
  if (key === 'w' || key === 'W') y -= step;
  if (key === 's' || key === 'S') y += step;
  if (key === 'a' || key === 'A') x -= step;
  if (key === 'd' || key === 'D') x += step;

  // Rotasi: R (+15 derajat = PI/12 radian)
  if (key === 'r' || key === 'R') {
    angle += PI / 12;
  }

  // Scaling: + (perbesar) dan - (perkecil)
  if (key === '+' || key === '=') {
    s = min(3.0, s + 0.1);
  }
  if (key === '-' || key === '_') {
    s = max(0.2, s - 0.1);
  }

  // Mirror horizontal: X (balik kiri-kanan)
  if (key === 'x' || key === 'X') {
    mx *= -1;
  }

  // Shear horizontal: H (miringkan, dibatasi agar bentuk tetap terbaca)
  if (key === 'h' || key === 'H') {
    h += PI / 18; // +10 derajat
    if (h > PI / 3) {
      h = -PI / 3;
    }
  }

  // Reset ke kondisi semula: 0 atau Spasi
  if (key === '0' || key === ' ') {
    x = width / 2;
    y = height / 2;
    angle = 0;
    s = 1;
    mx = 1;
    h = 0;
  }
}

function drawAirplane() {
  noStroke();
  rectMode(CENTER);

  // Badan pesawat (persegi panjang)
  fill(51, 65, 85);
  rect(0, 0, 140, 36, 10);

  // Kokpit (persegi panjang)
  fill(186, 230, 253);
  rect(35, -6, 30, 14, 4);

  // Hidung pesawat (segitiga)
  fill(239, 68, 68);
  triangle(70, -18, 70, 18, 115, 0);

  // Sayap atas & bawah (segitiga)
  fill(100, 116, 139);
  triangle(-20, -18, 25, -18, -35, -75);

  fill(71, 85, 105);
  triangle(-20, 18, 25, 18, -35, 75);

  // Ekor atas (segitiga)
  fill(239, 68, 68);
  triangle(-70, -18, -45, -18, -75, -50);
}

function drawInfo() {
  fill(15, 23, 42);
  noStroke();
  textSize(14);
  textAlign(LEFT, TOP);
  text("W/A/S/D   : Translasi", 20, 20);
  text("R         : Rotasi (+15°)", 20, 40);
  text("+ / -     : Scaling", 20, 60);
  text("X         : Mirror Horizontal", 20, 80);
  text("H         : Shear Horizontal", 20, 100);
  text("0 / Spasi : Reset ke Awal", 20, 120);

  textAlign(RIGHT, TOP);
  text("Posisi: (" + round(x) + ", " + round(y) + ")", width - 20, 20);
  text("Rotasi: " + (round(degrees(angle)) % 360) + "°", width - 20, 40);
  text("Skala: " + nf(s, 1, 1) + "x", width - 20, 60);
  text("Mirror X: " + (mx === 1 ? "Normal" : "Terbalik"), width - 20, 80);
  text("Shear X: " + round(degrees(h)) + "°", width - 20, 100);
}