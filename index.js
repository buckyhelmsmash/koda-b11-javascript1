// object method
const circle = {
  radius: 7,
  getArea: function () {
    return 3.14 * this.radius * this.radius;
  },
  getCircumference: function () {
    return 2 * 3.14 * this.radius;
  },
};

console.log(
  `A Circle with radius ${circle.radius}, has ${circle.getArea()} Area`,
);
console.log(
  `A Circle with radius ${circle.radius}, has ${circle.getCircumference()} Circumference`,
);

// callback
function circleWithCallback(radius, callback) {
  const { target, result } = callback(radius);
  console.log(`A Circle with radius ${radius}, has %f %s`, result, target);
}

const calcArea = (radius) => {
  const target = "Area";
  const result = 3.14 * radius * radius;
  return { target, result };
};

const caclCircumference = function (radius) {
  const target = "Circumference";
  const result = 2 * 3.14 * radius;

  return { target, result };
};

circleWithCallback(6, calcArea);
circleWithCallback(6, caclCircumference);
