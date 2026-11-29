import java.util.Scanner;

public class ArrayMultiplication {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int[] a = new int[5];
        int[] b = new int[5];
        int[] c = new int[5];

        System.out.println("Enter 5 elements of array A:");
        for (int i = 0; i < 5; i++) {
            a[i] = sc.nextInt();
        }

        System.out.println("Enter 5 elements of array B:");
        for (int i = 0; i < 5; i++) {
            b[i] = sc.nextInt();
        }

        for (int i = 0; i < 5; i++) {
            c[i] = a[i] * b[i];
        }

        System.out.println("Resultant array:");
        for (int i = 0; i < 5; i++) {
            System.out.println(c[i]);
        }

        sc.close();
    }
}
