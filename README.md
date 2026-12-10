## Object Method

In Javascript an Object can have many attributes, if the attribute value is a function, then it's called a Method.

_Example an object of a Cirlce has property radius, and methods to get it's own area and circumference_

```
const circle = {
  radius: 7,
  getArea: function () {
    return 3.14 * this.radius * this.radius;
  },
  getCircumference: function () {
    return 2 * 3.14 * this.radius;
  }
}
```

Method can also referencing a property of it's own object by using sytnax _**this**_

To call a method just like we call a function

```
circle.getArea()
circle.getCircumference()
```

# Callback

A callback in JavaScript is simply a function passed as an argument into another function, to be executed later (either immediately or after an asynchronous task finishes)

*Example: circleWithCallback can accpet a callback function to dynamically use the radius given to calculate either the **Area** or the **Circumference** of a Circle

```
unction circleWithCallback(radius, callback) {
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
```

Usage Example

```
circleWithCallback(6, calcArea)
circleWithCallback(6, caclCircumference)
```

result:

```
A Circle with radius 6, has 113.03999999999999 Area
A Circle with radius 6, has 37.68 Circumference
```
