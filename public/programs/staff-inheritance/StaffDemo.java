import java.util.Scanner;

class Staff {
    int staffId;
    String name;
    String phone;
    double salary;

    void read(Scanner sc) {
        System.out.print("Enter Staff ID: ");
        staffId = sc.nextInt();
        sc.nextLine();

        System.out.print("Enter Name: ");
        name = sc.nextLine();

        System.out.print("Enter Phone: ");
        phone = sc.nextLine();

        System.out.print("Enter Salary: ");
        salary = sc.nextDouble();
        sc.nextLine();
    }

    void display() {
        System.out.println("Staff ID: " + staffId);
        System.out.println("Name: " + name);
        System.out.println("Phone: " + phone);
        System.out.println("Salary: " + salary);
    }
}

class Teaching extends Staff {
    String domain;
    int publications;

    @Override
    void read(Scanner sc) {
        super.read(sc);
        System.out.print("Enter Domain: ");
        domain = sc.nextLine();
        System.out.print("Enter Publications: ");
        publications = sc.nextInt();
        sc.nextLine();
    }

    @Override
    void display() {
        super.display();
        System.out.println("Domain: " + domain);
        System.out.println("Publications: " + publications);
    }
}

class Technical extends Staff {
    String skills;

    @Override
    void read(Scanner sc) {
        super.read(sc);
        System.out.print("Enter Skills: ");
        skills = sc.nextLine();
    }

    @Override
    void display() {
        super.display();
        System.out.println("Skills: " + skills);
    }
}

class Contract extends Staff {
    int period;

    @Override
    void read(Scanner sc) {
        super.read(sc);
        System.out.print("Enter Contract Period (months): ");
        period = sc.nextInt();
        sc.nextLine();
    }

    @Override
    void display() {
        super.display();
        System.out.println("Contract Period: " + period + " months");
    }
}

public class StaffDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Teaching[] teaching = new Teaching[1];
        Technical[] technical = new Technical[1];
        Contract[] contract = new Contract[1];

        System.out.println("Enter Teaching Staff Details:");
        teaching[0] = new Teaching();
        teaching[0].read(sc);

        System.out.println("\nEnter Technical Staff Details:");
        technical[0] = new Technical();
        technical[0].read(sc);

        System.out.println("\nEnter Contract Staff Details:");
        contract[0] = new Contract();
        contract[0].read(sc);

        System.out.println("\nTEACHING STAFF");
        teaching[0].display();

        System.out.println("\nTECHNICAL STAFF");
        technical[0].display();

        System.out.println("\nCONTRACT STAFF");
        contract[0].display();

        sc.close();
    }
}
