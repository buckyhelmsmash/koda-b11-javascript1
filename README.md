# Algorithm to swap liquid between two glasses

1. Start
2. Prepare an empty glass (x) as a spare glass
3. Pour the tea from glass (a) into glass (x)
4. Pour the coffee from glass (b) into glass (a), the glass that first held the tea
5. Pour the tea from glass (x) into glass (b), the glass that first held the coffee
6. End

# Algorithm to check if the number is odd or even

1. Start
2. Input a number
3. Check if the remainder of the number divided by 2 is 0
4. If yes, then the number is even
5. If no, the number is odd
6. End

# Pseudocode to check if the number is odd or even

```
START
  INPUT number
  IF number MOD 2 = 0 THEN
    DISPLAY "the number is even"
  ELSE
    DISPLAY "the number is odd"
  END IF
END
```

# Flowchart check if the number is odd or even

```mermaid
flowchart TD
    A([Start]) --> B[/Input number/]
    B --> C{"number % 2 == 0"}
    C -->|Yes| D[/Display "the number is even"/]
    C -->|No| E[/Display "the number is odd"/]
    D --> F([End])
    E --> F
```

# Algorithm to calculate the area and circumference of a circle

1. Start
2. Input the radius of the circle
3. Calculate the area with 3.14 * radius * radius
4. Calculate the circumference with 2 * 3.14 * radius
5. Display the area and the circumference
6. End

# Pseudocode to calculate the area and circumference of a circle

```
START
  INPUT radius
  area = 3.14 * radius * radius
  circumference = 2 * 3.14 * radius
  DISPLAY area, circumference
END
```

# Circle area and circumference

```mermaid
flowchart TD
    Start([Start]) --> CallArea["Call circleArea(7)"]
    
    subgraph circleArea ["Function: circleArea(radius)"]
        L1["Input: radius = 7"] --> L2["Calculate: 3.14 * radius * radius"]
        L2 --> L3(["Return result"])
    end

    CallArea --> circleArea
    circleArea --> LogArea[/"Console Output: 'Area: ' + result"/]
    LogArea --> CallCircumference["Call circleCircumference(7)"]

    subgraph circleCircumference ["Function: circleCircumference(radius)"]
        K1["Input: radius = 7"] --> K2["Calculate: 2 * 3.14 * radius"]
        K2 --> K3(["Return result"])
    end

    CallCircumference --> circleCircumference
    circleCircumference --> LogCircumference[/"Console Output: 'Circumference: ' + result"/]
    LogCircumference --> End([End])
```
---

## Object Method

In Javascript an Object can have many attributes, if the attribute value is a function, then it's called a Method.

*Example an object of a Cirlce has property radius, and methods to get it's own area and circumference*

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

Method can also referencing a property of it's own object by using sytnax ***this***

To call a method just like we call a function

```
circle.getArea()
circle.getCircumference()
````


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
