/* Subject: Object-Oriented Programming
   Edit freely — `body` is Markdown. Use ~~~ fences for code blocks. */
StudyHub.add({
  id: "oop",
  title: "Object-Oriented Programming",
  code: "COMP6820001",
  icon: "☕",
  color: "#ef6c2f",
  tagline: "Inheritance, polymorphism, generics & the SOLID principles — plus the sensor-system exam project.",
  intro: "Java-based OOP. The final exam projects a build-a-system task very similar to the sensor monitoring project in main.zip, plus conceptual questions on polymorphism, abstraction, generics and SOLID.",
  examInfo: "Design + build task",
  blueprint: [
    { area: "Class relationships & inheritance", weight: "20%" },
    { area: "Polymorphism (override/overload)", weight: "20%" },
    { area: "Abstract classes & interfaces", weight: "20%" },
    { area: "Generics", weight: "15%" },
    { area: "SOLID principles", weight: "25%" }
  ],
  topics: [
    /* ---------------- 1. Polymorphism ---------------- */
    {
      id: "polymorphism",
      title: "Polymorphism",
      summary: "“Many shapes”: overriding vs overloading, static vs dynamic binding, ad-hoc and parametric polymorphism.",
      body:
`:::exam Exam focus
Be able to (1) define polymorphism, (2) distinguish **overriding vs overloading** in a code snippet, (3) say which is resolved at compile time vs runtime, and (4) name the four kinds: ad-hoc, parametric, subtype, coercion.
:::

## What polymorphism means

Polymorphism literally means **"many shapes"**. In OOP it is the ability of a variable, method, or object to take on **multiple forms** — the same interface or name behaving differently depending on the actual type involved.

Two key terms:

- **Subtype** — a type defined by a subclass (e.g. *Duck* is a subtype of *Animal*).
- **Supertype** — a type defined by a superclass.

A supertype reference can point to a subtype object: **Animal a = new Duck();**. Which method actually runs is decided by the real object, not the reference type.

## The two big categories

| Property | Overloading | Overriding |
|---|---|---|
| Also called | Ad-hoc / "trivial" polymorphism | Pure polymorphism |
| Same method name? | Yes | Yes |
| Same signature? | **No** (different params) | **Yes** (same name, params, return type) |
| Resolved | **Compile time** | **Runtime** |
| Binding | **Static** binding | **Dynamic** binding |
| Lives in | Same class (or sub/super) | Subclass overrides superclass |

### Overriding — same signature, redefined behaviour

A subclass replaces a method it inherited. Signature (name, parameter count + types) **and** return type must match.

~~~java
public class Animal {
    public void print() {
        System.out.println("This is a method from class Animal");
    }
}

public class Duck extends Animal {
    @Override
    public void print() {                 // same signature -> OVERRIDE
        System.out.println("This is class Duck");
    }
    public static void main(String[] args) {
        Animal objB = new Duck();         // supertype ref, subtype object
        Animal objH = new Animal();
        objH.print();   // -> "This is a method from class Animal"
        objB.print();   // -> "This is class Duck"  (dynamic binding!)
    }
}
~~~

The line **objB.print()** prints the *Duck* version even though the reference is *Animal* — that is **dynamic binding** at runtime.

### Overloading — same name, different parameters

Several methods share a name but differ in parameter list. The compiler picks one based on the argument types (**static binding**). The classic built-in example is the **+** operator: adding two ints vs two floats.

~~~text
1 + 2     = 3        // integer addition
3.14 + 0.0015 = 3.1415  // float addition
~~~

## Four classifications you should be able to name

- **Ad-hoc polymorphism** — function/operator **overloading**; one name, several unrelated implementations chosen by argument type (e.g. **+** on ints vs floats).
- **Parametric polymorphism** — **generics**: code written once that works for any type (e.g. an *ArrayList<T>*). Core of generic programming.
- **Subtype polymorphism** — overriding through inheritance; a subtype is used where a supertype is expected.
- **Coercion** — implicit type conversion, e.g. mixing an int and a float: **3.2 + 3 = 6.2**.

Another way the slides split it — by **when** it happens:

- **Static (compile-time):** generics, overloading.
- **Dynamic (run-time):** inheritance, abstract classes, interfaces, overriding.

:::tip Quick discriminator
If two methods have the **same name but different parameters** → overloading (compile time). If a subclass redefines a method with the **identical signature** → overriding (runtime).
:::`,
      flashcards: [
        { q: "Define polymorphism.", a: "“Many shapes” — the ability of a variable, method, or object to take on multiple forms; the same name/interface behaving differently based on the actual type." },
        { q: "Overriding vs overloading: which is compile-time and which is runtime?", a: "Overloading = compile time (static binding). Overriding = runtime (dynamic binding)." },
        { q: "What must match for a method to be an override?", a: "Same signature — same name, same parameter count/types — and same return type as the superclass method." },
        { q: "What is ad-hoc polymorphism?", a: "Function/operator overloading: one name with several distinct implementations chosen by argument type (e.g. + on ints vs floats)." },
        { q: "What is parametric polymorphism?", a: "Generics — writing code once that operates on values regardless of their data type (e.g. ArrayList<T>)." },
        { q: "In `Animal a = new Duck(); a.print();` whose print() runs?", a: "Duck's — the real object decides at runtime (dynamic binding), not the reference type." }
      ],
      quiz: [
        { q: "Two methods have the same name but different parameter lists. This is:", options: ["Overriding (runtime)", "Overloading (compile time)", "Coercion", "Subtyping"], answer: 1, explain: "Same name, different parameters = overloading, resolved by the compiler (static binding)." },
        { q: "Which is resolved using dynamic (late) binding?", options: ["Overloading", "Generics", "Overriding", "Operator + on integers"], answer: 2, explain: "Overriding is decided at runtime based on the actual object type." },
        { q: "Generics are an example of which kind of polymorphism?", options: ["Ad-hoc", "Parametric", "Coercion", "Subtype"], answer: 1, explain: "Parametric polymorphism = generic code that works for any type." }
      ]
    },

    /* ---------------- 2. Inheritance & class relationships ---------------- */
    {
      id: "inheritance",
      title: "Inheritance & Class Relationships",
      summary: "extends, super, constructor chaining, method overriding and the is-a vs has-a distinction.",
      body:
`:::exam Exam focus
Read a class hierarchy and predict behaviour: constructor chaining order, what **super(...)** does, and the difference between **is-a** (inheritance) and **has-a** (composition).
:::

## Inheritance basics

Inheritance lets a **subclass** reuse and extend a **superclass** with the **extends** keyword. The subclass inherits the superclass's accessible fields and methods and can add its own or **override** inherited ones.

~~~java
public abstract class Sensor {
    protected String name;
    protected String type;
    public Sensor(String name, String type) {   // superclass constructor
        this.name = name;
        this.type = type;
    }
}

public class Temperature extends Sensor {
    public Temperature(String name, String type) {
        super(name, type);     // call superclass constructor FIRST
    }
}
~~~

### super and constructor chaining

- **super(...)** calls the superclass constructor and **must be the first statement** in the subclass constructor.
- If you don't write it, Java inserts an implicit **super()** (no-arg). If the superclass has no no-arg constructor, that's a compile error.
- Construction runs **top-down**: superclass constructor body completes before the subclass constructor body.

### Access modifiers and inheritance

| Modifier | Same class | Subclass | Same package | Everywhere |
|---|---|---|---|---|
| private | ✓ | ✗ | ✗ | ✗ |
| (default) | ✓ | same-pkg | ✓ | ✗ |
| protected | ✓ | ✓ | ✓ | ✗ |
| public | ✓ | ✓ | ✓ | ✓ |

**protected** is the typical choice for fields a subclass needs (as in the sensor project's *name*, *type*, *values*).

## Relationships: is-a vs has-a

- **is-a → inheritance.** A *Temperature* **is a** *Sensor*. Use **extends**.
- **has-a → composition/aggregation.** A *Monitor* **has a** list of *Sensor* objects. Prefer composition when you only need to *use* another class, not specialise it.

:::key Favour composition over inheritance
Deep inheritance trees are rigid. If "B is-a A" isn't truly true, model it as "B has-a A" instead. This keeps classes loosely coupled (a theme that returns in SOLID).
:::

### Other relationships (UML vocabulary)

- **Association** — a general "uses" link between classes.
- **Aggregation** — a "whole/part" has-a where the part can exist independently.
- **Composition** — a stronger has-a where the part's lifetime is tied to the whole.
- **Dependency** — one class temporarily uses another (e.g. as a method parameter).`,
      flashcards: [
        { q: "What keyword creates a subclass in Java, and what does super(...) do?", a: "`extends` creates the subclass; `super(...)` invokes the superclass constructor and must be the first statement in the subclass constructor." },
        { q: "is-a vs has-a — which maps to inheritance and which to composition?", a: "is-a = inheritance (extends). has-a = composition/aggregation (hold a reference to another object)." },
        { q: "In what order do constructors execute in a hierarchy?", a: "Top-down: the superclass constructor completes before the subclass constructor body runs." },
        { q: "Which access modifier lets subclasses see a field but hides it from unrelated classes?", a: "protected." },
        { q: "Why favour composition over inheritance?", a: "It keeps classes loosely coupled and flexible; deep inheritance trees are rigid and force unwanted behaviour onto subclasses." }
      ],
      quiz: [
        { q: "Where must super(...) appear in a subclass constructor?", options: ["Anywhere", "As the first statement", "As the last statement", "It is illegal to call super"], answer: 1, explain: "super(...) must be the first statement, before any other code in the constructor." },
        { q: "A Car object contains an Engine object. This relationship is:", options: ["is-a (inheritance)", "has-a (composition)", "override", "interface segregation"], answer: 1, explain: "Containing another object is composition — a has-a relationship." },
        { q: "Which modifier is visible to subclasses but not to unrelated classes outside the package?", options: ["private", "public", "protected", "default"], answer: 2, explain: "protected exposes a member to subclasses (and the package) while hiding it from the wider world." }
      ]
    },

    /* ---------------- 3. Abstract classes & interfaces ---------------- */
    {
      id: "abstract-interface",
      title: "Abstract Classes & Interfaces",
      summary: "Abstract methods, when to choose an interface vs an abstract class, and multiple inheritance of type.",
      body:
`:::exam Exam focus
The comparison table below is a guaranteed source of marks. Know the rules on **variables, constructors, methods**, and that Java allows **single class inheritance but multiple interface implementation**.
:::

## Abstract classes

An **abstract class** is declared with the **abstract** keyword. It:

- **cannot be instantiated** (no **new AbstractClass()**), but can be subclassed;
- may contain a mix of **abstract methods** (no body, end with **;**) and concrete methods;
- may have constructors (called via the subclass through constructor chaining) and any kind of field.

If a class contains even one abstract method, the class itself **must** be declared abstract.

~~~java
abstract class Shape {
    public String color;
    public Shape() {}
    public void setColor(String c) { color = c; }   // concrete
    public String getColor() { return color; }
    abstract public double area();                  // abstract: no body
}

public class Point extends Shape {
    public double area() { return 0; }   // subclass MUST implement area()
}
~~~

## Interfaces

An **interface** is a class-like construct that (classically) contains **only constants and abstract methods**. Its intent is to specify **common behaviour** — a contract.

- Declared with **interface**; implemented with **implements**.
- Cannot be instantiated with **new**.
- All variables are implicitly **public static final** (constants).
- All methods are implicitly **public abstract** (in the classic model).

~~~java
interface Shape {
    double area();
    double volume();
}

public class Point implements Shape {
    public double area()   { return 0; }   // must override every method
    public double volume() { return 0; }
}
~~~

## Interface vs Abstract class — the table

| | Variables | Constructors | Methods |
|---|---|---|---|
| **Abstract class** | Any kind, no restriction | Yes (called via subclass constructor chain) | Any kind (abstract + concrete) |
| **Interface** | All **public static final** | **None** | All **public abstract** (classic) |

Two more crucial differences:

- An interface is **implemented**; an abstract class is **inherited (extended)**.
- Java allows **single inheritance for classes** but **multiple interfaces**:

~~~java
public class NewClass extends BaseClass implements Interface1, Interface2 { }

// an interface can extend several interfaces:
public interface NewIface extends Iface1, Iface2 { }
~~~

## Which do I choose?

- Use an **abstract class** when subclasses share **state** or common implementation code, and there's a true is-a relationship.
- Use an **interface** when unrelated classes must share a **capability/contract**, or when you need a class to fulfil **several** roles (multiple interfaces).

:::tip Mnemonic
**Interface = what an object can do** (a contract). **Abstract class = what an object partially is** (shared base + some behaviour).
:::`,
      flashcards: [
        { q: "Can you instantiate an abstract class or an interface with `new`?", a: "No to both. Abstract classes must be subclassed; interfaces must be implemented." },
        { q: "What is an abstract method?", a: "A method declared without an implementation — no body, ends with a semicolon. Any class containing one must itself be abstract." },
        { q: "In an interface, what are variables and methods implicitly?", a: "Variables are public static final (constants); methods are public abstract (classic model)." },
        { q: "How does Java handle multiple inheritance?", a: "A class can extend only ONE class but implement MANY interfaces — multiple inheritance of type, not of state." },
        { q: "Interface is ___; abstract class is ___ (keywords).", a: "Interface is `implements`; abstract class is `extends`." },
        { q: "When prefer an interface over an abstract class?", a: "When unrelated classes need a shared capability/contract, or a class must take on several roles (multiple interfaces)." }
      ],
      quiz: [
        { q: "Which statement about interfaces (classic Java) is TRUE?", options: ["They can have constructors", "Their variables are public static final", "They can be instantiated with new", "They can hold instance fields with state"], answer: 1, explain: "Interface variables are implicitly public static final constants; interfaces have no constructors and cannot be instantiated." },
        { q: "A class needs to combine behaviours from three different sources. Best approach in Java?", options: ["Extend three classes", "Implement three interfaces", "Use three constructors", "Make it abstract"], answer: 1, explain: "Java forbids multiple class inheritance but allows implementing multiple interfaces." },
        { q: "If a class contains one abstract method, then the class:", options: ["Can stay concrete", "Must be declared abstract", "Becomes an interface", "Cannot have fields"], answer: 1, explain: "Any class with an abstract method must itself be declared abstract." }
      ]
    },

    /* ---------------- 4. Generics ---------------- */
    {
      id: "generics",
      title: "Generics",
      summary: "Type-safe, reusable code: generic classes, interfaces and methods; compile-time checking.",
      body:
`:::exam Exam focus
Know **why** generics exist (compile-time type safety + no casting), how to declare a **generic class** and a **generic method**, and the syntax **<E>** before a static method's return type.
:::

## What generics are

Generics let you **specify the allowable types** a class or method works with. The compiler then catches incompatible uses **at compile time** instead of letting them blow up at runtime.

~~~java
ArrayList<String> list = new ArrayList<>();
list.add("Red");            // OK
list.add(new Integer(1));   // COMPILE ERROR — list only holds Strings
~~~

## Three advantages (memorise these)

- **Code reuse** — write a class/method/interface once, use it for any type.
- **Type safety** — errors surface at **compile time**, not runtime. Without generics, putting an Integer into a "list of names" compiles, then fails when you read it back.
- **No individual casting** — you don't have to cast on every retrieval. If the list is known to hold Strings, no **(String)** cast is needed.

## Generic classes & interfaces

A type parameter (commonly **E**, **T**, **K**, **V**) is declared in angle brackets; a concrete type is supplied when you use the class.

~~~java
GenericStack<String> stack1 = new GenericStack<>();
stack1.push("London");
stack1.push("Paris");

GenericStack<Integer> stack2 = new GenericStack<>();
stack2.push(1);   // autoboxing int -> Integer
~~~

You *could* just use **Object** instead of a type parameter, but generics improve **reliability and readability** because errors are caught at compile time (only Strings can go into a **GenericStack<String>**).

## Generic methods

A generic method declares its **own** type parameter, scoped to that method. Place the type parameter immediately **after static** (for static methods) and before the return type.

~~~java
public static <E> void print(E[] list) {
    for (E e : list) System.out.println(e);
}

// invoke — type is usually inferred:
print(integers);
print(strings);
// or explicitly:
GenericMethodDemo.<Integer>print(integers);
~~~

:::tip Common letters
**E** = Element, **T** = Type, **K**/**V** = Key/Value, **N** = Number. They are just conventions — any identifier works.
:::`,
      flashcards: [
        { q: "Name the three advantages of generics.", a: "Code reuse, type safety (errors at compile time), and no per-retrieval casting." },
        { q: "When are generic type errors caught?", a: "At compile time rather than runtime — the main reliability benefit." },
        { q: "How do you declare a generic method?", a: "Put the type parameter in angle brackets before the return type, e.g. `public static <E> void print(E[] list)`." },
        { q: "Why use a type parameter instead of Object?", a: "Better reliability and readability: the compiler enforces the specific type and you avoid casts on retrieval." },
        { q: "What does ArrayList<Integer> do when you add the int 1?", a: "Autoboxing — the primitive int is wrapped into an Integer object automatically." }
      ],
      quiz: [
        { q: "The main benefit of generics is that type errors are detected at:", options: ["Runtime", "Compile time", "Link time", "Never"], answer: 1, explain: "Generics shift type checking to compile time, catching mistakes earlier." },
        { q: "Which correctly declares a generic method?", options: ["public static void <E> print(E[] a)", "public static <E> void print(E[] a)", "public <E> static void print(E[] a)", "public static void print<E>(E[] a)"], answer: 1, explain: "The type parameter <E> goes after `static` and before the return type." },
        { q: "Adding `1` to an ArrayList<Integer> triggers:", options: ["A cast", "Autoboxing", "A compile error", "Type erasure"], answer: 1, explain: "The primitive int is autoboxed into an Integer." }
      ]
    },

    /* ---------------- 5. SOLID ---------------- */
    {
      id: "solid",
      title: "The SOLID Principles",
      summary: "SRP, OCP, LSP, ISP, DIP — five principles for maintainable, extensible OOP code, with Java examples.",
      body:
`:::exam Exam focus
For each letter: state the principle in one sentence, recognise a **violation** in code, and describe the **fix**. The OCP/Shape, ISP/Payment, and DIP/MessageService examples below come straight from the slides.
:::

## Why SOLID

**SOLID** is an acronym for five OOP design principles that make software **easier to maintain, extend and reuse**. Following them helps you avoid *code smells*, reduce dependencies, and improve readability and stability.

## S — Single Responsibility Principle (SRP)

> A class, module, or function should have **only one responsibility** — only **one reason to change**.

A class that registers students *and* calculates results *and* sends email has three reasons to change; touching one risks breaking the others. Split responsibilities apart.

~~~java
// VIOLATION: User stores data AND validates it
public class User {
    private String email, password;
    public boolean isValidEmail()    { return email.contains("@"); }
    public boolean isValidPassword() { return password.length() >= 8; }
}

// FIX: separate the validation responsibility
public class User { /* just data + getters/setters */ }

public class UserValidator {
    public boolean isValidEmail(String email)       { return email.contains("@"); }
    public boolean isValidPassword(String password) { return password.length() >= 8; }
}
~~~

## O — Open/Closed Principle (OCP)

> Software entities should be **open for extension but closed for modification** — add new behaviour without editing existing code.

Achieve it with **interfaces/abstract classes** + **polymorphism**.

~~~java
// VIOLATION: must edit calculateArea() for every new shape
public double calculateArea(Object shape) {
    if (shape instanceof Circle)    { ... }
    else if (shape instanceof Rectangle) { ... }   // edit again for Triangle...
}

// FIX: each shape implements a Shape contract
public interface Shape { double calculateArea(); }

public class Rectangle implements Shape {
    public double calculateArea() { return length * width; }
}
public class Circle implements Shape {
    public double calculateArea() { return Math.PI * radius * radius; }
}

public class AreaCalculator {                 // never changes for new shapes
    public double calculateTotalArea(List<Shape> shapes) {
        double total = 0;
        for (Shape s : shapes) total += s.calculateArea();   // polymorphism
        return total;
    }
}
~~~

## L — Liskov Substitution Principle (LSP)

> If S is a subclass of T, then objects of T can be **replaced by objects of S** without breaking the program.

A subclass must behave like its superclass — no surprising side effects, no weakening of expectations. The OCP Shape example above already satisfies LSP: any *Shape* subtype can stand in wherever a *Shape* is expected. A classic violation is a *Square extends Rectangle* whose **setWidth** also changes height, breaking code that assumed independent sides.

## I — Interface Segregation Principle (ISP)

> No client should be **forced to depend on methods it does not use**. Split fat interfaces into small, specific ones.

~~~java
// VIOLATION: one fat interface forces irrelevant methods
public interface Payment {
    void initiatePayments();
    Object status();
    List<Object> getPayments();
    void initiateLoanSettlement();
    void initiateRePayment();
}
// BankPayment is forced to throw UnsupportedOperationException for loan methods.

// FIX: many small interfaces
public interface InitiablePayment  { void initiatePayments(); }
public interface StatusPayment     { Object status(); }
public interface ListPayment       { List<Object> getPayments(); }
public interface SettleablePayment { void initiateLoanSettlement(); }
public interface RepayablePayment  { void initiateRePayment(); }

public class BankPayment implements InitiablePayment, StatusPayment, ListPayment { ... }
public class LoanPayment implements StatusPayment, ListPayment,
                                    SettleablePayment, RepayablePayment { ... }
~~~

## D — Dependency Inversion / Injection (DIP)

> Depend on **abstractions**, not concrete implementations. Receive collaborators from outside instead of creating them internally.

Hard-coded dependencies make code rigid and untestable. The fix: program to an interface, and **inject** the concrete service.

~~~java
// VIOLATION: MyApplication hard-codes EmailService
public class MyApplication {
    private EmailService email = new EmailService();   // tight coupling
}

// FIX: depend on an abstraction and inject it
public interface MessageService { void sendMessage(String msg, String rec); }

public class EmailServiceImpl implements MessageService { ... }
public class SMSServiceImpl   implements MessageService { ... }

public class MyDIApplication implements Consumer {
    private MessageService service;
    public MyDIApplication(MessageService svc) {   // injected via constructor
        this.service = svc;
    }
    public void processMessages(String msg, String rec) {
        service.sendMessage(msg, rec);
    }
}
~~~

Now adding Facebook messaging means writing a new service class — no edits to the application class. This also makes the app **testable** (inject a mock service).

:::key One-line recall
**S**ingle reason to change · **O**pen to extend / closed to modify · **L**subtypes substitutable · **I**nterfaces small & specific · **D**epend on abstractions, inject dependencies.
:::`,
      flashcards: [
        { q: "SRP — Single Responsibility Principle?", a: "A class should have only one responsibility / one reason to change. Split unrelated jobs into separate classes." },
        { q: "OCP — Open/Closed Principle?", a: "Open for extension, closed for modification. Add new behaviour via new classes implementing an interface, not by editing existing code." },
        { q: "LSP — Liskov Substitution Principle?", a: "Subtypes must be substitutable for their base type without breaking the program or introducing surprising behaviour." },
        { q: "ISP — Interface Segregation Principle?", a: "Don't force clients to depend on methods they don't use; split fat interfaces into small, specific ones." },
        { q: "DIP — Dependency Inversion/Injection?", a: "Depend on abstractions (interfaces), not concretions; inject concrete collaborators from outside rather than `new`-ing them internally." },
        { q: "Which SOLID principle is satisfied by making AreaCalculator loop over a List<Shape>?", a: "OCP (and it relies on LSP) — new shapes need no change to AreaCalculator." },
        { q: "What two practical benefits does dependency injection give?", a: "Loose coupling/extensibility (swap implementations without editing the consumer) and testability (inject mocks)." }
      ],
      quiz: [
        { q: "A class handles registration, result calculation AND email sending. Which principle does it violate?", options: ["OCP", "SRP", "LSP", "DIP"], answer: 1, explain: "Three responsibilities = three reasons to change = SRP violation." },
        { q: "Adding a new shape forces you to edit a giant if/else in calculateArea(). Which principle fixes this?", options: ["SRP", "ISP", "OCP", "LSP"], answer: 2, explain: "OCP: define a Shape interface so new shapes extend behaviour without modifying existing code." },
        { q: "A class is forced to implement interface methods it doesn't need (throwing UnsupportedOperationException). Violation of:", options: ["ISP", "DIP", "LSP", "SRP"], answer: 0, explain: "Interface Segregation — split the fat interface so classes implement only relevant methods." },
        { q: "Injecting a MessageService through a constructor instead of `new`-ing it inside follows:", options: ["OCP", "LSP", "DIP", "ISP"], answer: 2, explain: "Dependency Inversion/Injection: depend on the abstraction and receive the implementation from outside." },
        { q: "A Square subclass of Rectangle breaks code that sets width and height independently. This violates:", options: ["SRP", "LSP", "ISP", "OCP"], answer: 1, explain: "Liskov: the subtype isn't safely substitutable for the base type." }
      ]
    },

    /* ---------------- 6. Exam project ---------------- */
    {
      id: "exam-project",
      title: "Exam Review: The Sensor System Project",
      summary: "Worked walkthrough of the main.zip review project — abstraction, inheritance, polymorphism and a menu loop — the likely exam build.",
      body:
`:::exam What the exam projects
The review project (**main.zip**) is a **sensor monitoring system**. The final asks you to **design and build** a very similar program: an abstract base class, several concrete subclasses that override behaviour, a collection managed polymorphically, and a console menu. Master this and you can adapt it to any prompt (e.g. *Vehicles*, *BankAccounts*, *Employees*).
:::

## The design at a glance

| OOP concept | Where it appears |
|---|---|
| **Abstraction** | abstract class **Sensor** with abstract **collect()** / **showHistory()** |
| **Inheritance** | **Temperature**, **Humidity**, **AirQuality** all **extends Sensor** |
| **Polymorphism** | a **List<Sensor>** holds mixed subtypes; calling **collect()** runs the right override |
| **Encapsulation** | **protected** fields, accessed through the class API |

## The abstract base class

~~~java
public abstract class Sensor {
    protected String name;
    protected String type;
    protected Random rand;
    protected ArrayList<Integer> values;

    public Sensor(String name, String type) {
        this.name = name;
        this.type = type;
        this.rand = new Random();
        this.values = new ArrayList<>();
    }
    public abstract void collect();      // each sensor reads differently
    public abstract void showHistory();  // each sensor prints differently
}
~~~

Because **collect()** and **showHistory()** are abstract, *Sensor* itself can't be instantiated — every concrete sensor **must** provide its own version.

## A concrete subclass (overriding)

~~~java
public class Temperature extends Sensor {
    public Temperature(String name, String type) {
        super(name, type);            // chain to Sensor constructor
    }
    @Override
    public void collect() {
        int val = rand.nextInt(51) + 10;     // 10..60 C
        values.add(0, val);
        System.out.println(name + " -> " + val + "C");
    }
    @Override
    public void showHistory() {
        System.out.println(name + " -> [");
        for (int i = 0; i < values.size(); i++) {
            System.out.println(values.get(i) + "C");
            if (i < values.size() - 1) System.out.println(", ");
        }
        System.out.println("]");
    }
}
~~~

*Humidity* and *AirQuality* follow the same pattern but add a **threshold** field and flag an **anomaly** when a reading exceeds it — a clean example of subclasses **specialising** shared behaviour.

## The polymorphic collection + menu

The given **Main** sketches a menu loop. Here is a completed, exam-ready version showing the key idea — one **List<Sensor>** driven polymorphically:

~~~java
public class Main {
    Scanner sc = new Scanner(System.in);
    ArrayList<Sensor> sensors = new ArrayList<>();

    Main() {
        int choice = 0;
        do {
            System.out.println("1.Register 2.Collect All 3.Show History 4.Delete 5.Exit");
            choice = sc.nextInt(); sc.nextLine();
            switch (choice) {
                case 1: register();        break;
                case 2: collectAll();      break;   // polymorphism in action
                case 3: showAll();         break;
                case 4: delete();          break;
                case 5: System.out.println("Bye"); break;
                default: System.out.println("invalid");
            }
        } while (choice != 5);
    }

    void register() {
        System.out.print("Name: ");  String name = sc.nextLine();
        System.out.print("Type (temp/humid/air): "); String type = sc.nextLine();
        switch (type) {
            case "temp":  sensors.add(new Temperature(name, "Temperature")); break;
            case "humid": sensors.add(new Humidity(name, "Humidity", 80));   break;
            case "air":   sensors.add(new AirQuality(name, "AirQuality", 300)); break;
            default: System.out.println("unknown type");
        }
    }

    void collectAll() { for (Sensor s : sensors) s.collect(); }      // each runs its OWN collect()
    void showAll()    { for (Sensor s : sensors) s.showHistory(); }
    void delete() {
        System.out.print("Name to delete: "); String n = sc.nextLine();
        sensors.removeIf(s -> s.name.equals(n));
    }
    public static void main(String[] args) { new Main(); }
}
~~~

The line **for (Sensor s : sensors) s.collect();** is the heart of the exam: one loop, but each object runs its own overridden method via **dynamic binding**. Adding a new sensor type later means writing one new subclass — no change to **collectAll()** (that's OCP!).

## Exam checklist / how to adapt

- Identify the **common state + behaviour** → put it in an **abstract base class**.
- Make behaviour that differs per type **abstract** → force each subclass to implement it.
- Each subclass uses **super(...)** to initialise shared fields, then **@Override**s the abstract methods.
- Hold all objects in a **List<BaseType>** and operate on them in a **loop** (polymorphism).
- Wrap it in a **menu loop** (do/while + switch) reading from **Scanner**.
- Mention which **SOLID** principles you used (SRP per class, OCP for adding types) — easy bonus marks.

:::tip If they change the domain
Swap *Sensor → Account*, *Temperature → SavingsAccount*, *collect() → applyInterest()*. The structure is identical. Practise re-skinning it twice and you're ready.
:::`,
      flashcards: [
        { q: "Why can't the Sensor class be instantiated directly?", a: "It declares abstract methods (collect, showHistory), so it's abstract — only concrete subclasses that implement them can be instantiated." },
        { q: "What single line of code demonstrates polymorphism in the sensor project?", a: "`for (Sensor s : sensors) s.collect();` — each object runs its own overridden collect() via dynamic binding." },
        { q: "How do Humidity/AirQuality specialise the base behaviour?", a: "They add a threshold field and flag an 'Anomaly' when a reading exceeds the threshold." },
        { q: "Which SOLID principle lets you add a new sensor type without changing collectAll()?", a: "Open/Closed Principle — new subclass extends behaviour; the loop over List<Sensor> is unchanged." },
        { q: "Exam recipe for a build-a-system OOP task?", a: "Abstract base for shared state + abstract methods → concrete subclasses override them → hold all in a List<Base> → loop polymorphically → wrap in a Scanner menu (do/while + switch)." }
      ],
      quiz: [
        { q: "In `for (Sensor s : sensors) s.collect();`, how is the correct collect() chosen?", options: ["By the reference type Sensor at compile time", "By the actual object type at runtime (dynamic binding)", "Randomly", "By the order of registration"], answer: 1, explain: "Overridden methods resolve at runtime based on the real object — dynamic binding." },
        { q: "Adding a new Pressure sensor requires:", options: ["Editing collectAll()", "Editing the Sensor abstract class", "Just writing a new subclass extending Sensor", "Rewriting Main entirely"], answer: 2, explain: "Thanks to OCP, you add a subclass; the polymorphic loop already works with any Sensor." },
        { q: "Why are collect() and showHistory() declared abstract in Sensor?", options: ["To allow instantiation of Sensor", "To force every subclass to provide its own implementation", "To make them static", "To prevent overriding"], answer: 1, explain: "Abstract methods have no body and must be implemented by each concrete subclass." }
      ]
    }
  ]
});
