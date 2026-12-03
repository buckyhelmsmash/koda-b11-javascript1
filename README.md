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
