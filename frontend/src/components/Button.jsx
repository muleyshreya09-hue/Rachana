import { Link } from "react-router-dom";

export default function Button({ to, variant = "", className = "", children, ...props }) {
  const classes = ["btn", variant, className].filter(Boolean).join(" ");
  if (to) {
    return <Link to={to} className={classes} {...props}>{children}</Link>;
  }
  return <button className={classes} {...props}>{children}</button>;
}
