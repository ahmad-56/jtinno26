import { Link, useParams } from "react-router";
import categoryData from "../categoryData";
import schoolBackground from "../assets/school.jpg";
import { ButtonLink } from "../components/Button";

export function meta({ params }) {
  const category = categoryData.find(
    (item) => item.slug === params.categorySlug
  );

  if (!category) {
    return [{ title: "Category Not Found | JT Innoventions '26" }];
  }

  return [
    { title: `${category.title} | JT Innoventions '26` },
    {
      name: "description",
      content: `${category.description} View the ${category.title} study guide for JT Innoventions '26.`,
    },
  ];
}

export default function Category() {
  const { categorySlug } = useParams();
  const category = categoryData.find((item) => item.slug === categorySlug);

  if (!category) {
    return (
      <main className="min-h-screen px-6 pb-24 pt-32 text-center text-slate-100">
        <p className="mb-4 font-mono text-sm uppercase tracking-[0.3em] text-[var(--site-primary-hover)]">
          Error 404
        </p>
        <h1 className="mb-5 text-4xl font-semibold">Category not found</h1>
        <p className="mb-8 text-slate-400">
          The category you requested does not exist or may have moved.
        </p>
        <ButtonLink to="/categories" variant="secondary">View all categories</ButtonLink>
      </main>
    );
  }

  const { theme } = category;

  return (
    <main
      className="category-page relative min-h-screen overflow-hidden px-5 pb-24 pt-28 text-slate-100 sm:px-8 lg:px-12"
      style={{
        "--action-color": theme.primary,

        backgroundImage: `
          radial-gradient(
            circle at 18% 15%,
            ${theme.glow},
            transparent 35%
          ),
          radial-gradient(
            circle at 85% 35%,
            ${theme.glow},
            transparent 30%
          ),
          linear-gradient(
            180deg,
            color-mix(in srgb, var(--site-background) 90%, transparent),
            color-mix(in srgb, var(--color-surface) 95%, transparent)
          ),
          url("${schoolBackground}")
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(${theme.primary} 1px, transparent 1px),
            linear-gradient(90deg, ${theme.primary} 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <Link
          to="/categories"
          className="mb-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] hover:underline underline-offset-4"
          style={{ color: theme.primary }}
        >
          <span aria-hidden="true">←</span>
          All categories
        </Link>

        <section className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div
            className="relative overflow-hidden rounded-2xl border bg-black/30 p-3 backdrop-blur-sm"
            style={{
              borderColor: `${theme.primary}66`,
            }}
          >
            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{
                background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
              }}
            />
            <img
              src={category.img}
              alt={`${category.title} category artwork`}
              className="w-full rounded-xl object-cover"
            />
          </div>

          <div>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span
                className="rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em]"
                style={{
                  borderColor: `${theme.primary}66`,
                  backgroundColor: `${theme.primary}18`,
                  color: theme.primary,
                }}
              >
                {category.subject}
              </span>

              {category.compulsory && (
                <span
                  className="rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]"
                  style={{
                    borderColor: `${theme.secondary}66`,
                    backgroundColor: `${theme.secondary}18`,
                    color: theme.secondary,
                  }}
                >
                  Compulsory
                </span>
              )}
            </div>

            <p
              className="mb-3 text-xs uppercase tracking-[0.3em]"
              style={{ color: theme.secondary }}
            >
              Innoventions '26
            </p>
            <h1
              className="mb-6 text-[clamp(1.75rem,7vw,2.25rem)] uppercase leading-tight [overflow-wrap:anywhere] sm:text-5xl lg:text-6xl"
              id="headerText"
              style={{
                color: theme.primary,
              }}
            >
              {category.fullTitle}
            </h1>
            <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              {category.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href={category.pdfLink} target="_blank" rel="noopener noreferrer">
                Open study guide
              </ButtonLink>
              <ButtonLink
                href={category.pdfLink}
                variant="secondary"
                download={`${category.title}-Study-Guide.pdf`}
                icon={
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4" />
                  </svg>
                }
              >
                Download PDF
              </ButtonLink>
            </div>
          </div>
        </section>

        <section className="mt-16 lg:mt-20">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-semibold sm:text-4xl"
                  style={{ color: theme.secondary }}>
                Study Guide
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-400">
              If the preview isn’t available, use the Open Study
              Guide button above to view the PDF directly.
            </p>
          </div>

          <div
            className="overflow-hidden rounded-2xl border bg-slate-950/80 p-2 sm:p-3"
            style={{
              borderColor: `${theme.primary}55`,
            }}
          >
            <iframe
              src={`${category.pdfLink}#toolbar=1&navpanes=0&view=FitH`}
              title={`${category.title} study guide`}
              className="h-[70vh] min-h-[560px] w-full rounded-xl bg-white"
              loading="lazy"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
