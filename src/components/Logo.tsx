type LogoProps = {
  className?: string;
  /** "claro" para fundo Obsidian, "escuro" para fundo Gelo. */
  tom?: "claro" | "escuro";
};

/** Marca ORBITA: o "O" é uma órbita com um ponto Lime. */
export function Logo({ className = "", tom = "claro" }: LogoProps) {
  const cor = tom === "claro" ? "text-gelo" : "text-obsidian";
  return (
    <span
      className={`inline-flex items-center gap-[0.08em] ${cor} ${className}`}
      aria-label="ORBITA"
      role="img"
    >
      <svg
        viewBox="0 0 32 32"
        width="1em"
        height="1em"
        className="h-[0.86em] w-[0.86em] shrink-0"
        aria-hidden="true"
      >
        <circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" strokeWidth="5" />
        <circle cx="26.5" cy="7" r="4.5" fill="#C5F04A" />
      </svg>
      <span aria-hidden="true" className="titulo-marca leading-none">
        RBITA
      </span>
    </span>
  );
}
