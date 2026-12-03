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
