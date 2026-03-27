window.addEventListener("DOMContentLoaded", () => {
    const c = document.getElementById("c");

    if (c.getContext) {
        const ctx = c.getContext("2d");

        // Scaling factor
        const scale = 2;
        const cwidth = 600;
        const cheight = 300;

        // Step 1: Set high-res canvas
        c.width = cwidth * scale;
        c.height = cheight * scale;
        c.style.width = cwidth + "px";
        c.style.height = cheight + "px";

        // Step 2: Apply global scale
        ctx.scale(scale, scale);

        // Step 3: Coordinate transforms (flip y-axis)
        ctx.scale(1, -1);
        ctx.translate(20, -cheight);

        // Data
        const font_size = 6;
        const width = 20;
        const color = ["#00f", "#00f", "#00f", "#0Ff", "#00f"];
        const value = [20, 4, 21, 60, 6];
        const label = ["cat", "carrot", "moisture", "branch", "oil"];

        for (let i = 0; i < value.length; i++) {
            const X = i * width * 2;
            const Y = 5 + font_size * 2;
            const textX = X;
            const textY = -font_size - 5;

            ctx.fillStyle = color[i];
            ctx.fillRect(X, Y, width, value[i]); // This is now 2× scaled!

            ctx.save();
            ctx.scale(1, -1);
            ctx.translate(textX, textY);
            ctx.rotate(Math.PI / 16);

            ctx.fillStyle = "black";
            ctx.font = `${font_size}px serif`;
            ctx.fillText(label[i], 0, 0);

            ctx.restore();
        }

        // Draw Axes
        const startAxis = [-15, 5];
        const Xaxis = cwidth - 50;
        ctx.translate(...startAxis);

        ctx.beginPath();
        ctx.moveTo(Xaxis, 0);
        ctx.lineTo(0, 0);
        ctx.moveTo(Xaxis, 0);
        ctx.lineTo(Xaxis - 10, 5);
        ctx.lineTo(Xaxis - 10, -5);
        ctx.lineTo(Xaxis, 0);

        const Yaxis = Math.max(...value) * 2;
        ctx.moveTo(0, Yaxis);
        ctx.lineTo(0, 0);
        ctx.moveTo(0, Yaxis);
        ctx.lineTo(-5, Yaxis - 10);
        ctx.lineTo(5, Yaxis - 10);
        ctx.lineTo(0, Yaxis);

        ctx.stroke();

        // Flip back for normal text
        ctx.scale(1, -1);
        ctx.strokeStyle = "orange";
        ctx.strokeText("X", Xaxis + 10, 0);
        ctx.strokeText("Y", 10, -Yaxis);
    }
});
