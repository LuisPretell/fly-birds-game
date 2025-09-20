class Pipe {
  constructor() {
    this.spacing = 150;
    this.top = Math.random() * (300 - 50) + 50;
    this.bottom = this.top + this.spacing;
    this.x = 400;
    this.width = 40;
    this.speed = 2;
    this.passed = false;
  }

  draw(ctx) {
    ctx.fillStyle = "green";
    ctx.fillRect(this.x, 0, this.width, this.top);
    ctx.fillRect(this.x, this.bottom, this.width, 600 - this.bottom);
  }

  update() {
    this.x -= this.speed;
  }

  collides(bird) {
    if (
      bird.x < this.x + this.width &&
      bird.x + bird.width > this.x &&
      (bird.y < this.top || bird.y + bird.height > this.bottom)
    ) {
      return true;
    }
    return false;
  }
}
