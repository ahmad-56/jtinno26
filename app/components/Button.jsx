import { Link } from "react-router";

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M2 12h19m-7-7 7 7-7 7" />
    </svg>
  );
}

export function ButtonLink({ to, variant = "primary", children, icon = <Arrow />, ...props }) {
  const content = <>{children}{icon}</>;
  const className = `action action-${variant}`;

  return to ? (
    <Link to={to} className={className} {...props}>{content}</Link>
  ) : (
    <a className={className} {...props}>{content}</a>
  );
}
