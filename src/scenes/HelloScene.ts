import Phaser from "phaser";

export class HelloScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: { W: Phaser.Input.Keyboard.Key; A: Phaser.Input.Keyboard.Key; S: Phaser.Input.Keyboard.Key; D: Phaser.Input.Keyboard.Key };
  private frameText!: Phaser.GameObjects.Text;
  private frameCount = 0;
  private readonly speed = 240;

  constructor() {
    super("HelloScene");
  }

  create(): void {
    const { width, height } = this.scale;

    this.add.text(width / 2, 48, "RED Prototype Skeleton", {
      fontFamily: "monospace",
      fontSize: "28px",
      color: "#ffffff",
    }).setOrigin(0.5);

    this.add.text(width / 2, 88, "Arrows / WASD to move the square", {
      fontFamily: "monospace",
      fontSize: "16px",
      color: "#aaaaff",
    }).setOrigin(0.5);

    this.player = this.add.rectangle(width / 2, height / 2, 48, 48, 0xff3366);

    this.frameText = this.add.text(12, 12, "", {
      fontFamily: "monospace",
      fontSize: "14px",
      color: "#88ff88",
    });

    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wasd = this.input.keyboard!.addKeys("W,A,S,D") as typeof this.wasd;
  }

  update(_time: number, deltaMs: number): void {
    this.frameCount++;
    const delta = deltaMs / 1000;

    let vx = 0;
    let vy = 0;
    if (this.cursors.left?.isDown || this.wasd.A.isDown) vx -= 1;
    if (this.cursors.right?.isDown || this.wasd.D.isDown) vx += 1;
    if (this.cursors.up?.isDown || this.wasd.W.isDown) vy -= 1;
    if (this.cursors.down?.isDown || this.wasd.S.isDown) vy += 1;

    if (vx !== 0 || vy !== 0) {
      const len = Math.hypot(vx, vy);
      this.player.x += (vx / len) * this.speed * delta;
      this.player.y += (vy / len) * this.speed * delta;
    }

    const { width, height } = this.scale;
    this.player.x = Phaser.Math.Clamp(this.player.x, 24, width - 24);
    this.player.y = Phaser.Math.Clamp(this.player.y, 24, height - 24);

    if (this.frameCount % 30 === 0) {
      this.frameText.setText(`frames: ${this.frameCount}  fps: ${Math.round(this.game.loop.actualFps)}`);
    }
  }
}
