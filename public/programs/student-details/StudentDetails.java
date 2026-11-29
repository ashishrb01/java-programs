import java.util.Scanner;

class Student {
    String usn;
    String name;
    String branch;
    long phone;
    double percentage;

    void display() {
        System.out.printf("%-15s %-15s %-12s %-15d %.2f%n",
                usn, name, branch, phone, percentage);
    }
}

public class StudentDetails {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of students: ");
        int n = sc.nextInt();
        sc.nextLine();

        Student[] students = new Student[n];

        for (int i = 0; i < n; i++) {
            students[i] = new Student();

            System.out.println("Enter details of student " + (i + 1));
            System.out.print("USN: ");
            students[i].usn = sc.nextLine();

            System.out.print("Name: ");
            students[i].name = sc.nextLine();

            System.out.print("Branch: ");
            students[i].branch = sc.nextLine();

            System.out.print("Phone number: ");
            students[i].phone = sc.nextLong();

            System.out.print("Percentage: ");
            students[i].percentage = sc.nextDouble();
            sc.nextLine();
        }

        System.out.println();
        System.out.printf("%-15s %-15s %-12s %-15s %s%n",
                "USN", "NAME", "BRANCH", "PHONE", "PERCENTAGE");
        System.out.println("------------------------------------------------------------");

        for (int i = 0; i < n; i++) {
            students[i].display();
        }

        sc.close();
    }
}
