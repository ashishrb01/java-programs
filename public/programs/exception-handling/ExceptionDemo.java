import java.util.Scanner;

class DivisionByZeroException extends Exception {
    DivisionByZeroException(String message) {
        super(message);
    }
}

public class ExceptionDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter integer A: ");
        int a = sc.nextInt();

        System.out.print("Enter integer B: ");
        int b = sc.nextInt();

        try {
            if (b == 0) {
                throw new DivisionByZeroException("Division by zero is not allowed.");
            }

            int result = a / b;
            System.out.println("Result of A/B = " + result);
        } catch (DivisionByZeroException e) {
            System.out.println("Caught an exception: " + e.getMessage());
        }

        int[] arr = {10, 20, 30};

        try {
            System.out.println("Array element: " + arr[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Exception: Array index is out of bounds.");
        }

        sc.close();
    }
}
