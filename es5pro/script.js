
document.body.style.background = "#fff";

var colors = ["green", "red", "blue"];
var selectedColor = "green";

var colorGreen = document.getElementById("color-green");
var colorRed = document.getElementById("color-red");
var colorBlue = document.getElementById("color-blue");
var resetBtn = document.getElementById("reset-btn");

function Circle(x, y, radius, color) {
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

Circle.prototype.shrink = function () {
  var self = this;
  var shrinkInterval = setInterval(function () {
    self.radius -= 2;
    if (self.radius <= 0) {
      clearInterval(shrinkInterval);
      if (self.element.parentNode) {
        document.body.removeChild(self.element);
      }
    } else {
      self.element.style.width = self.radius * 2 + "px";
      self.element.style.height = self.radius * 2 + "px";

      var left =
        parseInt(self.element.style.left, 10) +
        (parseInt(self.element.style.width, 10) - self.radius * 2) / 2;
      var top =
        parseInt(self.element.style.top, 10) +
        (parseInt(self.element.style.height, 10) - self.radius * 2) / 2;

      self.element.style.left = left + "px";
      self.element.style.top = top + "px";
    }
  }, 15);
};

function highlightColor(selected) {
  colorGreen.style.border =
    selected === "green" ? "3px solid black" : "1px solid #888";
  colorRed.style.border =
    selected === "red" ? "3px solid black" : "1px solid #888";
  colorBlue.style.border =
    selected === "blue" ? "3px solid black" : "1px solid #888";
}

colorGreen.onclick = function () {
  selectedColor = "green";
  highlightColor("green");
};
colorRed.onclick = function () {
  selectedColor = "red";
  highlightColor("red");
};
colorBlue.onclick = function () {
  selectedColor = "blue";
  highlightColor("blue");
};
highlightColor(selectedColor);

document.body.onclick = function (event) {
  var controls = document.getElementById("controls");
  var target = event.target;
  while (target) {
    if (target === controls) return;
    target = target.parentNode;
  }

  var radius = Math.floor(Math.random() * (200 - 10 + 1)) + 10;

  new Circle(event.clientX, event.clientY, radius, selectedColor);
};

resetBtn.onclick = function () {
  var circles = document.getElementsByClassName("circle");
  for (var i = circles.length - 1; i >= 0; i--) {
    circles[i].parentNode.removeChild(circles[i]);
  }
  selectedColor = "green";
  highlightColor("green");
};
