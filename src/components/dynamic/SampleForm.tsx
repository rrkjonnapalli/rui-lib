import { Form, Input, Select, SelectItem, Checkbox, Button } from "@heroui/react";

export default function SampleForm() {

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    console.log("Form data:", data, e.currentTarget);
  };

  return (
    <Form
      className="flex flex-col gap-4 max-w-md"
      onSubmit={onFormSubmit}
    >
      <Input isRequired label="Name" name="name" validate={(value) => {
        if (value === 'admin') {
          return "You are not an admin";
        }
        return null;
      }} />
      <Input isRequired label="Email" name="email" type="email" />
      <Select label="Role" name="role" isRequired>
        <SelectItem key="admin">Admin</SelectItem>
        <SelectItem key="user">User</SelectItem>
      </Select>
      <Checkbox value="true" name="terms">Accept Terms and Conditions</Checkbox>
      <Button type="submit">Submit</Button>
    </Form>
  )
}