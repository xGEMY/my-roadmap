# Day 1 — Classes, Objects, Constructors, And Access Modifiers

## Objective

Understand the difference between a class and an object, create instances, initialize their state through constructors, and control access to their members.

You should finish today able to create a class with typed properties and methods, instantiate it, explain what its constructor does, and choose a suitable access modifier for each member.

## Video slot — 12m 21s total

Source: **Elzero Web School — Learn TypeScript In Arabic 2022**. [Course playlist](https://www.youtube.com/playlist?list=PLDoPjvoNmBAy532K9M_fjiAmrJ0gkCyLJ)

Watch these specific lessons:

1. **#27 — Class Type Annotations** — 03:41  
   [YouTube](https://www.youtube.com/watch?v=mD3qHYKNBfo)
2. **#28 — Class Access Modifiers And Parameters Properties** — 08:40  
   [YouTube](https://www.youtube.com/watch?v=FzROwTuVKr8)

### Concepts to understand

- What a class represents
- What an object / instance is
- The `class` keyword
- Properties (fields) and methods
- Constructors and initialization
- The `new` keyword
- Property and method type annotations
- Constructor parameter properties
- `public`, `private`, and `protected`
- `readonly`
- The difference between a class definition and an instance created from it

Remember:

- A **class** describes the structure and behavior that its instances will have.
- An **object** is a concrete instance created from a class.
- A **constructor** initializes a new instance.
- `private` is not a replacement for proper validation. Use methods to protect important state and enforce business rules.

## Setup

You already have TypeScript configured from Week 3. Create a new folder for this week's exercises:

```bash
cd backend-career-shift
mkdir -p week-04/src
cd week-04
npm init -y
npm install --save-dev typescript
npx tsc --init
```

Configure `tsconfig.json` with the same compiler settings used in Week 3:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "CommonJS",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "noEmitOnError": true,
    "skipLibCheck": true
  }
}
```

Create `week-04/.gitignore`:

```gitignore
node_modules/
dist/
```

Create:

```text
week-04/src/day-01.ts
```

Compile and run your code:

```bash
npx tsc
node dist/day-01.js
```
