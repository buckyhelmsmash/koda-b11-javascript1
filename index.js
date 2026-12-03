function circleWithCallback(radius, callback) {
  const { target, result } = callback(radius)
  console.log(`A Circle with radius ${radius}, has %f %s`, result, target)
}

const calcArea = (radius) => {
  const target = "Area"
  const result = 3.14 * radius * radius;
  return {target, result}
}

const caclCircumference = function (radius) {
  const target = "Circumference"
  const result =  2 * 3.14 * radius;

  return {target, result}
}


circleWithCallback(6, calcArea)
circleWithCallback(6, caclCircumference)
