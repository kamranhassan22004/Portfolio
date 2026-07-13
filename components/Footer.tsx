export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-fog sm:flex-row lg:px-8">
        <p>&copy; {new Date().getFullYear()} Kamran Hassan. All rights reserved.</p>
        <p className="font-mono">Built with Next.js, Tailwind CSS &amp; React Three Fiber.</p>
      </div>
    </footer>
  );
}
