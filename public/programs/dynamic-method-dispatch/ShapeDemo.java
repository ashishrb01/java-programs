abstract class Shape {
    abstract void area();

    void display() {
        System.out.println("Calculating area:");
    }
}

class Circle extends Shape {
    double radius = 5;

    @Override
    void area() {
        System.out.println("Area of circle = " + (Math.PI * radius * radius));
    }
}

class Rectangle extends Shape {
    double length = 10;
    double breadth = 5;

    @Override
    void area() {
        System.out.println("Area of rectangle = " + (length * breadth));
    }
}

class Triangle extends Shape {
    double base = 6;
    double height = 4;

    @Override
    void area() {
        System.out.println("Area of triangle = " + (0.5 * base * height));
    }
}

public class ShapeDemo {
    public static void main(String[] args) {
        Shape s;

        s = new Circle();
        s.display();
        s.area();

        s = new Rectangle();
        s.display();
        s.area();

        s = new Triangle();
        s.display();
        s.area();
    }
}
