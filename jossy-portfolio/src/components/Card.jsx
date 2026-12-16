export default function Card({ children, name, className = "" }) {
  return <div className={className}>{children ?? name}</div>;
}
