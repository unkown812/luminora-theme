***

name: "Question"
about: "Ask a question about Luminora"
title: "❓ Question"
labels: ["question"]
body:

- type: textarea
  attributes:
  label: "Question"
  placeholder: "What do you want to know?"
  validations:
  required: true
- type: textarea
  attributes:
  label: "Context"
  placeholder: "Provide details about your question (e.g., environment, steps taken, etc.)"
  validations:
  required: true
- type: textarea
  attributes:
  label: "Steps Taken"
  placeholder: "What have you already tried to resolve this?"
  validations:
  required: true
- type: checkbox
  attributes:
  label: "I've read the issue guidelines"
  description: "Please confirm you've read the guidelines before submitting"
  validations:
  required: true
