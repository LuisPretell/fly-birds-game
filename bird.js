class Bird {
  constructor(avatar) {
    this.x = 80;
    this.y = 150;
    this.width = 40;
    this.height = 40;
    this.gravity = 0.6;
    this.lift = -10;
    this.velocity = 0;
    this.avatar = avatar;
  }

  draw(ctx) {
    ctx.font = "30px Arial";
    ctx.fillText(this.avatar, this.x, this.y + 30);
  }

  update() {
    this.velocity += this.gravity;
    this.y += this.velocity;

    if (this.y + this.height > 600) {
      this.y = 600 - this.height;
      this.velocity = 0;
    }
  }

  flap() {
    this.velocity = this.lift;
  }
}
