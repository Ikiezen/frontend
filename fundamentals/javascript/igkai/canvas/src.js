const colors = ["#00f", "#F00", "#F0f", "#0Ff", "#00f"]
const values = [20, 4, 21, 60, 6]
const labels = ["cat", "carrot", "moisture", "branch", "oil"]


window.addEventListener("DOMContentLoaded", () => {


    const c = document.getElementById("b");

    if (c.getContext) {

        const ctx = c.getContext("2d");
        const cwidth = 300;
        const cheight = 150;
        const scale = window.devicePixelRatio || 1;
        c.width = cwidth * scale;
        c.height = cheight * scale;
        c.style.width = cwidth + "px";
        c.style.height = cheight + "px";
        ctx.scale(scale, scale);

        const font_size = 6;
        ctx.scale(1, -1);
        ctx.translate(20, -cheight)
        const width = 20
        for (let i = 0; i < values.length; i++) {

            const X = i * width * 2
            const Y = 5 + font_size * 2

            const textX = X;
            const textY = -font_size - 5;

            ctx.fillStyle = colors[i];
            ctx.fillRect(X, Y, width, values[i]);

            ctx.save()
            ctx.scale(1, -1)

            ctx.translate(textX, textY); // Move to text position
            ctx.rotate(Math.PI / 16); // Rotate 45 degrees counter-clockwise

            ctx.fillStyle = "black";
            ctx.font = `${font_size}px serif`;
            ctx.fillText(labels[i], 0, 0); // Draw at rotated origin

            ctx.restore(); // Restore context
        }
        // X

        const startAxis = [-15, 5]
        const Xaxis = cwidth - 50
        ctx.translate(...startAxis)
        ctx.beginPath()

        ctx.moveTo(Xaxis, 0);
        ctx.lineTo(0, 0)
        ctx.moveTo(Xaxis, 0)
        ctx.lineTo(Xaxis - 10, 5)
        ctx.lineTo(Xaxis - 10, -5)
        ctx.lineTo(Xaxis, 0)
        // Y
        const Yaxis = Math.max(...values) * 2
        ctx.moveTo(0, Yaxis);
        ctx.lineTo(0, 0);

        ctx.moveTo(0, Yaxis);
        ctx.lineTo(-5, Yaxis - 10)
        ctx.lineTo(5, Yaxis - 10)

        ctx.lineTo(0, Yaxis);
        ctx.stroke()

        ctx.scale(1, -1);
        ctx.strokeStyle = "orange"
        ctx.strokeText("X", Xaxis + 10, 0)
        ctx.strokeText("Y", 10, -Yaxis)

        ctx.setTransform(1, 0, 0, 1, 0, 0);

        ctx.font = `${font_size*4}px serif`;
        ctx.fillStyle = "black"
        ctx.fillText("Bar Chart", cwidth/scale, 20)
    }
});


window.addEventListener("DOMContentLoaded", () => {
    const c = document.getElementById("c");
    const ctx = c.getContext("2d");

    // Optional: make it sharp on high-DPI screens
    const scale = window.devicePixelRatio || 1;
    c.width = 300 * scale;
    c.height = 300 * scale;
    c.style.width = "300px";
    c.style.height = "300px";
    ctx.scale(scale, scale);

    // Data
    const total = values.reduce((a, b) => a + b);
    const cx = 150;
    const cy = 150;
    const radius = 100;
    let startAngle = 0;

    for (let i = 0; i < values.length; i++) {
        const sliceAngle = (values[i] / total) * Math.PI * 2;
        // Draw slice
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = colors[i];
        ctx.fill();

        // Label position
        const midAngle = startAngle + sliceAngle / 2;
        const labelX = cx + Math.cos(midAngle) * (radius + 20);
        const labelY = cy + Math.sin(midAngle) * (radius + 20);

        const valueX = cx + Math.cos(midAngle) * (radius - 20);
        const valueY = cy + Math.sin(midAngle) * (radius - 20);


        ctx.fillStyle = "black";
        ctx.font = "10px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(labels[i], labelX, labelY);


        ctx.font = "12px sans-serif";
        ctx.fillText(values[i], valueX, valueY);
        ctx.fillText(total, cx,cy+10);

        startAngle += sliceAngle;
    }

        ctx.strokeStyle = "black"
        ctx.strokeText("Pie Chart", c.width/scale /2, 20)
    
});

window.addEventListener("DOMContentLoaded", () =>{
    const a = document.getElementById("a")
    const ctx = a.getContext("2d");

    a.width = 400
    a.height = 400

    let x = 50
    let y = 50

    const size = 30
    const speed = 4

    const keys = {
        ArrowUp: false,
        ArrowDown: false,
        ArrowLeft: false,
        ArrowRight: false,
    }

    window.addEventListener("keydown", (e) => {
        if (keys.hasOwnProperty(e.key)) {
            keys[e.key] = true;
        }
    })

     window.addEventListener("keyup", (e) => {
        if (keys.hasOwnProperty(e.key)) {
            keys[e.key] = false;
        }
    })

    function updatePosition() {
        if (keys.ArrowUp && y>0) y-=speed;
        if (keys.ArrowDown && y<a.height-size) y+=speed;
        if (keys.ArrowLeft && x>0) x-=speed;
        if (keys.ArrowRight&& x<a.width - size) x+=speed;
    }

    function animate() {
        updatePosition()
        ctx.clearRect(0,0,a.width,a.height)
        ctx.fillStyle = 'purple'
        ctx.fillRect(x,y,size,size)

        requestAnimationFrame(animate); // ANIMATION LOOP
    }

    animate();
})