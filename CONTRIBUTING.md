# Contributing to Helgoland

Thank you for your interest in contributing to Helgoland! Contributions of all kinds are welcome, including bug reports, documentation improvements, and code changes.

This guide explains how to set up the project, work on changes, and submit contributions.

## 1. Getting Started

### Prerequisites

Before starting development, make sure you have:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) (the repository specifies version 10.16.0 in `.nvmrc`)
- [npm](https://www.npmjs.com/)

### Fork and Clone the Repository

1. Fork the [Helgoland repository](https://github.com/52North/helgoland) on GitHub.
2. Clone your fork:

```bash
git clone https://github.com/YOUR_USERNAME/helgoland.git
cd helgoland
```

3. Add the original repository as an upstream remote:

```bash
git remote add upstream https://github.com/52North/helgoland.git
```

4. Install dependencies:

```bash
npm install
```

## 2. Development Workflow

Helgoland provides two Angular applications: `timeseries` and `complete`.

### Start the Development Server

For the timeseries application:

```bash
npm start
```

For the complete application:

```bash
npm run start:complete
```

The development server is available at [http://localhost:4200](http://localhost:4200).

### Build the Applications

For the timeseries application:

```bash
npm run build
```

For the complete application:

```bash
npm run build:complete
```

The build output is generated in the corresponding directory under `dist/`.

## 3. Code Guidelines

Please follow the existing conventions when modifying the codebase.

### Editor Configuration

Follow the settings defined in `.editorconfig`:

- Use UTF-8 encoding.
- Use two spaces for indentation.
- Include a final newline.
- Remove trailing whitespace, except where Markdown formatting requires it.

### TypeScript

The project uses TSLint. Follow the existing rules defined in `tslint.json`, including:

- Use single quotes for strings.
- Use semicolons at the end of statements.
- Prefer `const` when a variable is not reassigned.
- Use strict equality checks where appropriate.
- Avoid unused variables and unnecessary code.
- Follow existing naming and formatting conventions.

### Stylesheets and Templates

When modifying SCSS, HTML templates, or other frontend resources, maintain consistency with the surrounding code.

## 4. Testing and Code Quality

Before submitting code changes, run the relevant checks.

### Unit Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

### Build

```bash
npm run build
```

For changes affecting the complete application, also run:

```bash
npm run build:complete
```

Please check the output and address any errors introduced by your changes.

## 5. Git Workflow

Create a separate branch for your contribution instead of working directly on the development branch.

Update your local development branch:

```bash
git checkout develop
git pull upstream develop
```

Create a branch for your work:

```bash
git checkout -b feature/your-feature-name
```

For bug fixes:

```bash
git checkout -b fix/your-bug-fix
```

For documentation changes:

```bash
git checkout -b docs/your-documentation-change
```

### Commit Your Changes

Keep commits focused and use clear, descriptive messages.

```bash
git add .
git commit -m "Add contributor documentation"
```

### Submit a Pull Request

1. Push your branch to your GitHub fork:

```bash
git push origin your-branch-name
```

2. Open GitHub and create a pull request against the appropriate development branch of the 52North/helgoland repository.
3. Provide a clear description of what you changed and why.
4. Link the related issue when applicable.
5. Include relevant testing information.

Please keep pull requests focused on a single issue or improvement.

## 6. Reporting Bugs and Suggesting Improvements

When reporting a bug, provide:

- A clear and descriptive title.
- Steps to reproduce the problem.
- Expected behavior.
- Actual behavior.
- Relevant error messages or screenshots.
- Environment details, including browser and operating system where relevant.

Before opening a new issue, check whether a similar issue already exists.

## 7. Getting Help

For questions about development or contributions, refer to the project documentation and existing GitHub discussions.

You can also open an issue in the repository when you encounter a problem or need clarification.

## 8. Thank You

Thank you for helping improve Helgoland and contributing to open-source software!