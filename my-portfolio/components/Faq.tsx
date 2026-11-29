const questions = [
  {
    question: "What kind of work does Brian focus on?",
    answer:
      "Backend systems, API-driven products, developer platforms, automation tools, and the product workflows that make them useful.",
  },
  {
    question: "Which technologies are central to the portfolio?",
    answer:
      "The work here includes Java, Spring Boot, Python, Django, REST APIs, PostgreSQL, Docker, Linux, Git, Flutter, and browser-native frontend technologies.",
  },
  {
    question: "How can I get in touch?",
    answer:
      "Use the contact form or email Brian directly. GitHub and LinkedIn are also available from the contact section and footer.",
  },
];

export default function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="w-full px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-secondary">FAQ</p>
        <h2 id="faq-heading" className="mt-3 text-2xl font-black tracking-tight text-foreground sm:text-4xl">A quick way to understand the work.</h2>
        <div className="mt-7 divide-y divide-ui-border/10 rounded-2xl border border-ui-border/10 bg-ui-surface/[0.05] px-5 sm:px-7">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-3 font-semibold text-foreground marker:content-none">
                {question}
                <span aria-hidden="true" className="text-xl text-accent-secondary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 pr-8 text-sm leading-7 text-foreground-secondary">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
