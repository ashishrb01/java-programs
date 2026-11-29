// ✏️ EDIT `site` below with your own details.
export const site = {
  owner: "Your Name",
  course: "Object Oriented Programming with Java · Lab Record",
  tagline:
    "All my Java lab programs in one place. Open a program, then copy or download the full code.",
};

// Each program's code lives in:  public/programs/<slug>/<file>
// and its sample output in:      public/programs/<slug>/output.txt
export const programs = [
  {
    number: 1,
    slug: "quadratic-equation",
    title: "Quadratic Equation",
    icon: "sigma",
    file: "QuadraticEquation.java",
    short: "Find all real roots of ax² + bx + c = 0 using the quadratic formula.",
    question:
      "Develop a Java program that prints all real solutions to the quadratic equation ax² + bx + c = 0. Read a, b and c, and use the quadratic formula.",
    tags: ["Scanner", "if-else", "Math.sqrt"],
  },
  {
    number: 2,
    slug: "array-multiplication",
    title: "Multiplication of Two Arrays",
    icon: "table",
    file: "ArrayMultiplication.java",
    short: "Multiply two arrays element by element and print the resultant array.",
    question: "Construct a Java program for multiplication of two arrays.",
    tags: ["Arrays", "for loop", "Scanner"],
  },
  {
    number: 3,
    slug: "student-details",
    title: "Student Details",
    icon: "users",
    file: "StudentDetails.java",
    short: "A Student class with USN, name, branch, phone and percentage, printed as a table.",
    question:
      "Create a Java class for student details with the following variables: USN, Name, Branch, Phone Number and Percentage. Develop a Java program to create student objects and print the USN, name, branch, phone number and percentage of each student with suitable headings.",
    tags: ["Class", "Objects", "printf"],
  },
  {
    number: 4,
    slug: "method-constructor-overloading",
    title: "Method & Constructor Overloading",
    icon: "layers",
    file: "BoxDemo.java",
    short: "Same name, different parameters: overloaded constructors and methods in a Box class.",
    question:
      "Develop a Java program to demonstrate method overloading and constructor overloading.",
    tags: ["Overloading", "Constructors", "Polymorphism"],
  },
  {
    number: 5,
    slug: "exception-handling",
    title: "Exception Handling",
    icon: "shield",
    file: "ExceptionDemo.java",
    short: "Custom division-by-zero exception and array index out-of-bounds handling.",
    question:
      "Develop a Java program to read two integers A and B, compute A/B and print the result when B is not zero. Raise an exception when B = 0. Also demonstrate the working of array index out-of-bounds exception.",
    tags: ["try-catch", "Custom exception", "throw"],
  },
  {
    number: 6,
    slug: "staff-inheritance",
    title: "Staff Inheritance",
    icon: "network",
    file: "StaffDemo.java",
    short: "Staff superclass with Teaching, Technical and Contract subclasses.",
    question:
      "Design a superclass called Staff with the details Staff ID, Name, Phone and Salary. Extend this class by creating three subclasses: Teaching (Domain, Publication), Technical (Skills) and Contract (Period). Develop a Java program to read and display at least three staff objects of these three categories.",
    tags: ["Inheritance", "super", "@Override"],
  },
  {
    number: 7,
    slug: "dynamic-method-dispatch",
    title: "Dynamic Method Dispatch",
    icon: "shapes",
    file: "ShapeDemo.java",
    short: "Abstract Shape class with Circle, Rectangle and Triangle resolved at runtime.",
    question: "Demonstrate dynamic method dispatch using an abstract class.",
    tags: ["Abstract class", "Runtime polymorphism"],
  },
  {
    number: 8,
    slug: "packages-access-modifiers",
    title: "Packages & Access Modifiers",
    icon: "package",
    file: "Packages.txt",
    short: "Packages P1 and P2 showing private, public, protected and default access.",
    question:
      "Create two packages P1 and P2. In package P1, create classes A, B and C, with B and C using class A. In package P2, create classes D and E that use class A from package P1. Demonstrate the working of access modifiers (private, public, protected and default) in the classes.",
    tags: ["Packages", "Access modifiers", "import"],
  },
];

export function getProgram(slug) {
  return programs.find((p) => p.slug === slug);
}
