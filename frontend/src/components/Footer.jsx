import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="app-footer">
      <span>© {new Date().getFullYear()} HireSense AI</span>
      <span>
        Built for better interviews <Sparkles size={13} />
      </span>
    </footer>
  );
}
