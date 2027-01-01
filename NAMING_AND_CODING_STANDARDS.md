# Naming Conventions and Coding Standards

Naming conventions are shared rules for naming variables, functions, classes, files, and other parts of a program. Coding standards are broader guidelines for writing code consistently, clearly, and safely. Exact conventions can vary between teams, so follow the project’s existing style guide when one exists.

## Common naming styles

- **camelCase**: The first word starts lowercase; each following word starts uppercase. Examples: `firstName`, `calculateTotal`.
- **PascalCase**: Every word starts uppercase. Examples: `UserProfile`, `OrderService`.
- **snake_case**: Words are lowercase and separated by underscores. Examples: `first_name`, `calculate_total`.
- **UPPER_SNAKE_CASE**: Uppercase words separated by underscores, often used for constants. Example: `MAX_RETRIES`.
- **kebab-case**: Lowercase words separated by hyphens. Examples: `user-profile`, `task-list.js`. It is common for URLs and some file names; it cannot be used for ordinary JavaScript or Python identifiers.

## Language case sensitivity

A **case-sensitive** language treats uppercase and lowercase letters as different characters in identifiers. JavaScript, Python, and Java are case-sensitive:

```js
const userName = "Ari";
const username = "Sam"; // A different identifier
```

In a case-insensitive language or context, capitalization does not distinguish identifiers. Some languages and tools are case-insensitive, and case sensitivity can also depend on the database, filesystem, or specific context. Do not assume every tool handling your code follows the language's rules.

In case-sensitive languages, use consistent capitalization and check spelling carefully. `UserProfile`, `userProfile`, and `userprofile` may all refer to different names.

## Naming conventions by technology

These are widely used defaults, not unbreakable rules:

| Technology | Common conventions |
| --- | --- |
| JavaScript and Node.js | Variables and functions: `camelCase`; classes and constructor functions: `PascalCase`; constants: often `UPPER_SNAKE_CASE` when they are fixed configuration values. Module/file naming varies by project. |
| React | Components and component files: usually `PascalCase` (for example, `TaskList.jsx`); hooks: `camelCase` and start with `use` (for example, `useTasks`); props, variables, and functions: `camelCase`. |
| Python | Variables, functions, and modules: `snake_case`; classes and exceptions: `PascalCase`; constants: `UPPER_SNAKE_CASE`. These conventions are described in PEP 8. |
| Java | Classes, interfaces, and enums: `PascalCase`; methods and variables: `camelCase`; constants (`static final`): commonly `UPPER_SNAKE_CASE`; package names: lowercase, usually dot-separated. |

Use descriptive names that communicate purpose: prefer `taskCount` to `x`, and `fetchUserProfile` to `doThing`. Avoid encoding implementation details or repeating information already obvious from the surrounding context.

## Loose and strict typing

The terms **loose** and **strict** typing are used informally and can mean different things. It helps to separate two independent ideas:

- **Dynamic vs. static typing** describes when types are checked. In a dynamically typed language, types are associated with values and many type errors are found while the program runs. JavaScript and Python are dynamically typed. In a statically typed language, types are checked before or during compilation. Java is statically typed. TypeScript adds static type checking to JavaScript.
- **Weak vs. strong typing** describes how readily a language implicitly converts values between types. JavaScript permits some implicit conversions (for example, `"5" + 1` produces `"51"`), while Python and Java generally require more explicit conversions in comparable situations.

“Strict typing” is often used to mean static typing, strong typing, or simply stricter checking; it is not one precise classification. A dynamically typed language can still have strong type rules, and a statically typed language can still perform some implicit conversions. Types are not a measure of code quality: understand the language’s behavior, validate input, and make conversions explicit when that improves clarity.

## Coding standards beyond naming

Useful team standards commonly cover:

- Indentation, whitespace, line length, and formatting.
- How to organize files, modules, components, and packages.
- Function and class size, error handling, and input validation.
- Comments and documentation: explain intent and non-obvious decisions.
- Tests, logging, accessibility, and security-sensitive practices.
- Linting and formatting tools that check or apply agreed rules automatically.

For example, use a formatter and linter configured for the repository rather than reformatting files to personal preference. In Python, follow PEP 8 unless the project documents another style. In JavaScript and React, follow the repository’s ESLint and formatter configuration. In Java, follow the project’s established conventions and formatter.

## Why consistent conventions matter

Good naming and coding standards make code easier to read, review, maintain, and debug. They reduce avoidable misunderstandings, help developers move between files and teams, and make differences in a code review more likely to represent meaningful changes rather than formatting noise. Automated checks also catch common style issues early.

Consistency is more valuable than a personal preference for one naming style. Agree on a style, document exceptions, and apply it uniformly.
