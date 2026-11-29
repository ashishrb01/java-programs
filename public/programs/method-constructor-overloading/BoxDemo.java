class Box {
    int length;
    int width;

    // Constructor with no arguments
    Box() {
        length = 10;
        width = 10;
    }

    // Constructor with one argument
    Box(int side) {
        length = side;
        width = side;
    }

    // Constructor with two arguments
    Box(int l, int w) {
        length = l;
        width = w;
    }

    // Method with no arguments
    void display() {
        System.out.println("Length = " + length);
        System.out.println("Width = " + width);
    }

    // Overloaded method with one argument
    void display(int x) {
        System.out.println("Length = " + length);
        System.out.println("Width = " + width);
        System.out.println("Value = " + x);
    }
}

public class BoxDemo {
    public static void main(String[] args) {
        Box b1 = new Box();
        Box b2 = new Box(20);
        Box b3 = new Box(20, 30);

        System.out.println("CONSTRUCTOR OVERLOADING");
        System.out.println("Object b1 (no-argument constructor):");
        b1.display();

        System.out.println("\nObject b2 (one-argument constructor):");
        b2.display();

        System.out.println("\nObject b3 (two-argument constructor):");
        b3.display();

        System.out.println("\nMETHOD OVERLOADING");
        b1.display(100);
    }
}
