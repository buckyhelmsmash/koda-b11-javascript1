const circle = {
  radius: 6,
  getArea: function () {
    return 3.14 * this.radius * this.radius;
  },
  getCircumference: function () {
    return 2 * 3.14 * this.radius;
  },
  printAreaCirucumference: function () {
    console.log(`Area of circle with radius ${this.radius} : `, this.getArea())
    console.log(`Circumference of circle with radius ${this.radius}: `, this.getCircumference())
  }
}

circle.printAreaCirucumference()
circle.radius = 7
circle.printAreaCirucumference()
circle.radius = 9
circle.printAreaCirucumference()
