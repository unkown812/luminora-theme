***

name: "Feature Request"
about: "Request a new feature for Luminora"
title: "🚀 Feature Request"
labels: ["enhancement"]
body:

- type: textarea
  attributes:
  label: "Problem Description"
  placeholder: "What problem are you trying to solve?"
  validations:
  required: true
- type: textarea
  attributes:
  label: "Proposed Solution"
  placeholder: "What feature would you like to see implemented?"
  validations:
  required: true
- type: textarea
  attributes:
  label: "Use Case"
  placeholder: "How would this feature be used? Who would benefit?"
  validations:
  required: true
- type: textarea
  attributes:
  label: "Additional Context"
  placeholder: "Any other relevant information (screenshots, examples, etc.)"
  validations:
  required: false
- type: checkbox
  attributes:
  label: "I've read the issue guidelines"
  description: "Please confirm you've read the guidelines before submitting"
  validations:
  required: true
