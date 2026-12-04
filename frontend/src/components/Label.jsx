export default function Label({ icon: Icon, children }) {
  return (
    <span className="eyebrow">
      {Icon && <Icon size={14} />} {children}
    </span>
  );
}
