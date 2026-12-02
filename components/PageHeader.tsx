type Props = { eyebrow: string; title: string; lede?: string; id?: string };

/** Calm, light-blue page intro used on inner pages (no photo). */
export function PageHeader({ eyebrow, title, lede, id = "page-title" }: Props) {
  return (
    <section className="page-header" aria-labelledby={id}>
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id={id} className="h1">
          {title}
        </h1>
        {lede ? <p className="page-header__lede">{lede}</p> : null}
      </div>
    </section>
  );
}
