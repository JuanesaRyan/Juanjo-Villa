/** Re-mounts on navigation, giving each page a soft fade-in transition (see .page-enter in globals.css). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
