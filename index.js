const circle = {
  radius: 7,
  getArea: function () {
    return 3.14 * this.radius * this.radius;
  },
  getCircumference: function () {
    return 2 * 3.14 * this.radius;
  },
  printAreaCirucumference: function () {
    console.log("Area: ", this.getArea())
    console.log("Circumference: ", this.getCircumference())
  }
}


circle.printAreaCirucumference()
