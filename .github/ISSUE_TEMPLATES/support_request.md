***

name: "Support Request"
about: "Request help or clarification about Luminora"
title: "❓ Support Request"
labels: ["question"]
body:

- type: textarea
  attributes:
  label: "Question or Issue"
  placeholder: "What do you need help with?"
  validations:
  required: true
- type: textarea
  attributes:
  label: "Details"
  placeholder: "Provide context about your question or issue"
  validations:
  required: true
- type: textarea
  attributes:
  label: "Steps Taken"
  placeholder: "What have you already tried to resolve this?"
  validations:
  required: true
- type: textarea
  attributes:
  label: "Preferred Contact Method"
  placeholder: "How would you like us to respond?"
  validations:
  required: true
- type: checkbox
  attributes:
  label: "I've read the issue guidelines"
  description: "Please confirm you've read the guidelines before submitting"
  validations:
  required: true
