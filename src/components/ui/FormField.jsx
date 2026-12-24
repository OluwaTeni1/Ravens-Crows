export default function FormField({
  label,
  name,
  as: Field = "input",
  ...props
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <Field name={name} {...props} />
    </label>
  );
}
