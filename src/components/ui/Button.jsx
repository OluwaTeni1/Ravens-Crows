import { Link } from "react-router-dom";

export default function Button({
  to,
  variant = "primary",
  className = "",
  ...props
}) {
  const classes = `btn btn-${variant} ${className}`;
  if (to) return <Link to={to} className={classes} {...props} />;
  return <button type="button" className={classes} {...props} />;
}
