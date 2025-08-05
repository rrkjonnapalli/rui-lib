export const CONTROLLED_FORM_CONFIG = {
  title: "Controlled Form",
  description: "This form is controlled by the parent component.",
  items: [
    {
      type: "input",
      name: "name",
      label: "Name",
      placeholder: "Enter your name",
      required: true,
    },
    {
      type: "input",
      name: "email",
      label: "Email",
      placeholder: "Enter your email",
      required: true,
      inputType: "email",
    },
    {
      type: "input",
      name: "password",
      label: "Password",
      placeholder: "Enter your password",
      required: true,
      inputType: "password",
    },
    {
      type: "select",
      name: "country",
      label: "Country",
      required: true,
      options: [
        { value: "ar", label: "Argentina" },
        { value: "us", label: "United States" },
        { value: "ca", label: "Canada" },
        { value: "uk", label: "United Kingdom" },
        { value: "au", label: "Australia" },
      ],
    },
    {
      type: "checkbox",
      name: "terms",
      label:
        'I agree to the <a href="https://example.com/terms">terms and conditions</a>',
    },
  ]
}
