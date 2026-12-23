const link =
  "font-medium text-text-secondary hover:text-accent focus-visible:text-accent";

export default function SiteFooter() {
  return (
    <footer className="max-w-md pb-16 text-sm text-text-muted sm:pb-0">
      <p>
        Layout inspired by{" "}
        <a href="https://brittanychiang.com" target="_blank" rel="noreferrer noopener" className={link}>
          Brittany Chiang
        </a>
        &rsquo;s portfolio. Built with{" "}
        <a href="https://nextjs.org" target="_blank" rel="noreferrer noopener" className={link}>
          Next.js
        </a>{" "}
        and{" "}
        <a href="https://tailwindcss.com" target="_blank" rel="noreferrer noopener" className={link}>
          Tailwind CSS
        </a>
        , deployed with{" "}
        <a href="https://vercel.com" target="_blank" rel="noreferrer noopener" className={link}>
          Vercel
        </a>
        . All text is set in the{" "}
        <a href="https://rsms.me/inter/" target="_blank" rel="noreferrer noopener" className={link}>
          Inter
        </a>{" "}
        typeface.
      </p>
    </footer>
  );
}
