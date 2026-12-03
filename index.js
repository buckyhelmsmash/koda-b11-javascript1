const circle = {
  radius: 7,
  getArea: function () {
    return 3.14 * this.radius * this.radius;
  },
  getCircumference: function () {
    return 2 * 3.14 * this.radius;
  }
}

console.log("Area: ", circle.getArea())
console.log("Circumference: ", circle.getCircumference())
