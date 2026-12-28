***

name: "Bug Report"
about: "Report a bug in Luminora"
title: "🐛 Bug Report"
labels: ["bug"]
body:

- type: textarea
  attributes:
  label: "Description"
  placeholder: "A clear and concise description of what you're reporting"
  validations:
  required: true
- type: textarea
  attributes:
  label: "Steps to Reproduce"
  placeholder: "How did you encounter the issue? Please be specific."
  validations:
  required: true
- type: textarea
  attributes:
  label: "Environment"
  placeholder: "What you were doing when you found the bug (e.g., editing a TypeScript file, using React components, etc.)"
  validations:
  required: true
- type: textarea
  attributes:
  label: "Additional Context"
  placeholder: "Any other details that might be helpful (screenshots, error messages, etc.)"
  validations:
  required: false
- type: checkbox
  attributes:
  label: "I've read the issue guidelines"
  description: "Please confirm you've read the guidelines before submitting"
  validations:
  required: true
