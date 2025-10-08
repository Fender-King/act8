document.body.style.background = "#fff";

let selectedColor = "green";

const colorGreen = document.getElementById("color-green");
const colorRed = document.getElementById("color-red");
const colorBlue = document.getElementById("color-blue");
const resetBtn = document.getElementById("reset-btn");

class Circle {
  constructor(x, y, radius, color) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;

    this.element = document.createElement("div");
    this.element.className = "circle";
    this.element.style.position = "absolute";
    this.element.style.left = this.x - this.radius + "px";
    this.element.style.top = this.y - this.radius + "px";
    this.element.style.width = this.radius * 2 + "px";
    this.element.style.height = this.radius * 2 + "px";
    this.element.style.background = this.color;
    this.element.style.borderRadius = "50%";
    this.element.style.pointerEvents = "none";

    document.body.appendChild(this.element);

    this.shrink();
  }

  shrink() {
    const shrinkInterval = setInterval(() => {
      this.radius -= 2;
      if (this.radius <= 0) {
        clearInterval(shrinkInterval);
        if (this.element.parentNode) {
          document.body.removeChild(this.element);
        }
      } else {
        this.element.style.width = this.radius * 2 + "px";
        this.element.style.height = this.radius * 2 + "px";

        const left =
          parseInt(this.element.style.left, 10) +
          (parseInt(this.element.style.width, 10) - this.radius * 2) / 2;
        const top =
          parseInt(this.element.style.top, 10) +
          (parseInt(this.element.style.height, 10) - this.radius * 2) / 2;

        this.element.style.left = left + "px";
        this.element.style.top = top + "px";
      }
    }, 15);
  }
}

function highlightColor(selected) {
  colorGreen.style.border =
    selected === "green" ? "3px solid black" : "1px solid #888";
  colorRed.style.border =
    selected === "red" ? "3px solid black" : "1px solid #888";
  colorBlue.style.border =
    selected === "blue" ? "3px solid black" : "1px solid #888";
}

colorGreen.onclick = () => {
  selectedColor = "green";
  highlightColor("green");
};
colorRed.onclick = () => {
  selectedColor = "red";
  highlightColor("red");
};
colorBlue.onclick = () => {
  selectedColor = "blue";
  highlightColor("blue");
};
highlightColor(selectedColor);

document.body.onclick = (event) => {
  const controls = document.getElementById("controls");
  let target = event.target;
  while (target) {
    if (target === controls) return;
    target = target.parentNode;
  }

  const radius = Math.floor(Math.random() * (200 - 10 + 1)) + 10;
  new Circle(event.clientX, event.clientY, radius, selectedColor);
};

resetBtn.onclick = () => {
  const circles = document.getElementsByClassName("circle");
  for (let i = circles.length - 1; i >= 0; i--) {
    circles[i].parentNode.removeChild(circles[i]);
  }
  selectedColor = "green";
  highlightColor("green");
};