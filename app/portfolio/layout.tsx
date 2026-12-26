export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return <><a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-black focus:text-white focus:p-3">Skip to main content</a>{children}</>;
}
