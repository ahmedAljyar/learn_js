# Copilot Instructions

## Project overview

- This repository is a small static JavaScript learning project.
- The application entry point is `index.html`.
- There is currently no package manager, framework, build system, or test suite.

## Working with the code

- Use plain HTML, CSS, and JavaScript unless the task explicitly introduces a new technology.
- Keep changes small and focused on the requested learning exercise.
- Preserve the existing document structure and editability of the page.
- Prefer semantic HTML elements and accessible markup.
- Use responsive, mobile-first CSS when adding styles.
- Keep JavaScript simple, readable, and appropriate for learners.
- Avoid unnecessary dependencies, generated files, and build configuration.

## File conventions

- Keep the main page in `index.html`.
- Use lowercase, descriptive file and folder names.
- Separate CSS and JavaScript into their own files when they grow beyond a few lines or the exercise requires it.
- Use relative paths for local assets and files.

## HTML conventions

- Keep the HTML5 document structure (`<!DOCTYPE html>`, `html`, `head`, and `body`) intact.
- Include the character encoding and responsive viewport metadata.
- Use meaningful `title` text when changing or creating pages.
- Use descriptive text and accessible attributes for images and controls.

## JavaScript conventions

- Prefer modern, browser-supported JavaScript syntax.
- Wrap page initialization in `DOMContentLoaded` or place scripts after the relevant HTML.
- Use `const` by default and `let` only when reassignment is needed.
- Avoid globals by wrapping independent exercises in functions or modules.
- Use clear names and small functions instead of complex inline logic.
- Guard DOM lookups before attaching behavior when elements may be absent.

## Validation

- Before finishing, inspect the changed files and any diffs.
- Open `index.html` in a browser or serve the repository with a simple local HTTP server and verify the requested behavior.
- For HTML/CSS/JavaScript-only changes, check the browser console for errors and test the relevant user interaction.
- Do not add dependencies solely for validation.
