# Backend Career Shift — Week 4

## Object-Oriented Programming (OOP) With TypeScript

**Time commitment:** 20 hours total  
**Schedule:** 4 days × 5 hours  
**Week:** 4  
**Learning mode:** Self-study + handwritten/code-by-hand labs  
**Primary language:** TypeScript  
**Prerequisites:** Weeks 1–3 completed; comfortable with JavaScript, TypeScript types, functions, interfaces, and Git  
**Version control:** Git + GitHub  
**AI policy:** AI may be used **only after attempting an exercise**, and only to verify, test, explain an error, or give a conceptual hint. It must not write the solution.

---

## Week 4 Goal

This week you will learn **Object-Oriented Programming (OOP) directly in TypeScript**. You already know how to describe data with types and interfaces. Now you will learn when it makes sense to group data and behavior into classes, create objects from those classes, protect an object's internal state, and model relationships between objects.

By the end of this week, you should be able to design and implement a small in-memory domain model using TypeScript classes without turning every function or data structure into a class.

You will learn:

- Classes and objects (instances)
- Properties, methods, and constructors
- Constructor parameter properties
- Access modifiers: `public`, `private`, and `protected`
- `readonly` properties
- Encapsulation and protecting object state
- Getters and setters
- Static properties and methods
- Implementing interfaces with classes
- Inheritance with `extends` and constructor chaining with `super`
- Method overriding and the `override` keyword
- Abstract classes and abstract methods
- Polymorphism
- Composition and the principle of preferring composition when inheritance is not a genuine fit
- How to decide between a plain object/interface, a class, and a function

### Not this week

Do **not** study:

- Generics in depth
- Advanced TypeScript utility, mapped, or conditional types
- Design patterns such as Factory, Strategy, Repository, or Unit of Work
- SOLID principles in depth
- Node.js APIs
- Express or NestJS
- HTTP APIs
- PostgreSQL or ORMs
- Dependency injection frameworks
- Unit-testing frameworks
- Microservices

Those topics come later. This week, focus on understanding classes and modeling a small problem with them. Do not try to memorize every OOP term or design pattern.

---

## Daily Content

Each day has its own tutorials file (video links + concepts) and lab exercises file:

| Day | Tutorials | Labs |
|---|---|---|
| Day 1 — Classes, Objects, Constructors, And Access Modifiers | [day-01/tutorials.md](day-01/tutorials.md) | [day-01/labs.md](day-01/labs.md) |
| Day 2 — Encapsulation, Getters, Setters, And Static Members | [day-02/tutorials.md](day-02/tutorials.md) | [day-02/labs.md](day-02/labs.md) |
| Day 3 — Interfaces, Abstract Classes, And Contracts | [day-03/tutorials.md](day-03/tutorials.md) | [day-03/labs.md](day-03/labs.md) |
| Day 4 — Inheritance, Composition, Overriding, And Polymorphism | [day-04/tutorials.md](day-04/tutorials.md) | [day-04/labs.md](day-04/labs.md) |

## Graduation Project

See [graduation-project.md](graduation-project/graduation-project.md) for the Final Week 4 Challenge and the Week 4 Graduation Gate.

---

# Rules for the Entire Week

### 1. You must type the code yourself

Do not copy code from the video. Pause the video, close it, and reproduce the idea yourself. Change the example to a pharmacy-related example so you prove that you understood the concept rather than memorized the instructor's code.

### 2. No AI-generated solutions

You may ask AI to:

- generate test cases for your class or method
- check whether your implementation satisfies the requirements
- explain a TypeScript compiler error
- explain a concept you already attempted to use
- give you one conceptual hint without showing the solution
- review whether a class has too many responsibilities, without rewriting it

You may **not** ask:

- "Design all the classes for me."
- "Solve this exercise."
- "Write the code for me."
- "Fix my entire implementation."
- "Convert this requirement into a complete OOP solution."
- "Generate the final pharmacy system."

### 3. Try before asking

When stuck:

1. Read the requirements again.
2. Identify the objects or concepts involved in the problem.
3. Write down the data each object needs to own.
4. Decide which behavior belongs with that data.
5. Sketch the class/interface relationship on paper.
6. Implement a small part and compile it.
7. Read the compiler error carefully.
8. Only then ask for a conceptual hint.

### 4. Do not use classes just to use OOP

A class is useful when an object needs to own state and behavior together, enforce rules, or provide a clear responsibility. A simple data record may be better represented by an interface and a plain object. A standalone calculation may be better as a function.

Do not create a class for every noun in a requirement. Avoid large classes that do everything.

### 5. Protect object state

Do not expose every property as freely editable. Think about what must remain valid after an object is created.

For example, an inventory quantity should not become negative just because another part of the program assigns `item.quantity = -10`. Prefer methods that enforce the rule, such as `addStock()` and `removeStock()`.

### 6. Keep every day's work

Use the same repository from Weeks 1–3 and add a Week 4 folder:

```text
backend-career-shift/
├── week-01/
├── week-02/
├── week-03/
└── week-04/
    ├── src/
    │   ├── day-01.ts
    │   ├── day-02.ts
    │   ├── day-03.ts
    │   ├── day-04.ts
    │   └── pharmacy-inventory.ts
    ├── dist/                 # Generated JavaScript; do not edit manually (ignored by Git)
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    └── tsconfig.json
```

Do not delete failed attempts. They are part of your learning record.

### 7. Commit your work

Continue using Git. Make meaningful commits after completing each day's work. Push your completed Week 4 work to GitHub.

### 8. TypeScript access modifiers are not all runtime security boundaries

For this week, understand the language-level behavior:

- `public` members can be accessed from anywhere.
- `private` members can be accessed only inside the class that declares them, as enforced by TypeScript's type checker.
- `protected` members can be accessed inside the declaring class and its subclasses.
- `readonly` prevents reassignment after initialization, but it does not deeply freeze an object or array stored in that property.

TypeScript's `private` keyword is primarily a compile-time restriction. JavaScript's `#privateField` syntax provides runtime-enforced private fields. Know that the distinction exists, but do not get distracted by advanced details this week.

---

# Daily Structure

Each day is exactly **5 hours**.

| Activity | Time |
|---|---:|
| Learn / watch videos | ~1 hour maximum |
| Recall + reproduce examples | ~30 min |
| Break | ~10 min |
| Lab exercises | ~2h 30m |
| Review + self-test | ~50 min |
| **Total** | **5 hours** |

The video slot is a **maximum of 60 minutes**. The selected videos below are much shorter than that limit. Do not fill the remaining time by watching unrelated videos; use it to pause, reproduce examples, sketch class relationships, and make sure you understand the lesson.

The videos are from **Elzero Web School — Learn TypeScript In Arabic 2022**. They are short, sequential lessons in Arabic. The official study plan lists the class lessons in this order. [Official TypeScript study plan](https://elzero.org/study/typescript-study-plan/) · [YouTube playlist](https://www.youtube.com/playlist?list=PLDoPjvoNmBAy532K9M_fjiAmrJ0gkCyLJ)

---

# AI Verification Protocol

After completing an exercise yourself, AI may be used for verification.

Good prompts:

> Here is my TypeScript class and the exercise requirements. Do not rewrite my code. Give me test cases that cover normal and invalid inputs.

> Here is my TypeScript compiler error. Explain what the error means in beginner-friendly terms. Do not provide the corrected code.

> Here is my class design. Tell me whether I have exposed state that could become invalid. Do not redesign the classes for me.

> Here are two classes and their relationship. Explain whether the relationship appears to be inheritance or composition, and give me one reason. Do not write code.

> Here is my base class and subclass. Tell me whether the subclass correctly overrides the base method. Do not rewrite the implementation.

> I attempted this problem for 20 minutes. Give me one conceptual hint only, without pseudocode or code.

Bad prompts:

> Design all the classes for me.

> Solve this for me.

> Write the implementation for me.

> Refactor my project into OOP.

> Generate the pharmacy inventory system.

> Fix this code completely.

---

# End-of-Week Reflection

Write this in a separate file: `week-04/reflection.md`.

```text
1. The easiest OOP concept for me was:

2. The hardest OOP concept for me was:

3. The difference between a class and an object that I understand is:

4. The difference between an interface and an abstract class that I understand is:

5. The rule I used to decide between inheritance and composition is:

6. The invalid state my class prevents is:

7. The exercise I could not solve immediately was:

8. What I learned from solving it:

9. What I still do not understand:

10. What I can now model with TypeScript classes without a tutorial:

11. My confidence this week (1–10):
```

Bring this reflection to the Week 5 review.

---

## Next Week

Week 5 will move from language-level programming into **how the web and backend applications communicate**. You will begin learning the client/server model, the Internet basics needed for backend work, HTTP requests and responses, URLs, methods, headers, status codes, and JSON.

Do not start NestJS yet. Finish the Week 4 graduation gate first.
