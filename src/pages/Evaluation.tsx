import { ArrowRight } from "lucide-react";
import Seo from "@/components/Seo";
import { CallToAction, Download, PageHeader, Section, TextLink } from "@/components/Blocks";
import { evaluationHtml, getArticle } from "@/lib/content";
import { products, services } from "@/lib/evaluation-offer";
import { downloads } from "@/lib/site";

const Evaluation = () => {
  const article = getArticle("who-checks-the-ai")!;
  return (
    <>
      <Seo
        title="Independent AI evaluation"
        description="Independent evaluation of AI systems, from choosing a vendor to keeping a live system working: readiness reviews, failure diagnosis and release testing, run in your environment, and kits to test an AI assistant yourself."
        path="/evaluation"
      />

      <PageHeader title="Independent AI evaluation">
        <p>We test whether an AI system actually works before it goes into production, and give you a clear verdict backed by evidence.</p>
        <p>
          We test the whole system as you will run it: the model, its data and retrieval, prompts, permissions and the
          hardware it runs on. The testing runs inside your own environment, so your data never leaves it.
        </p>
      </PageHeader>

      <Section title="Services" id="services">
        <p className="max-w-3xl">Each service answers a problem at one stage of an AI system’s life. All are fixed-fee and quoted per engagement.</p>
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug} className="card flex flex-col">
              <h3 className="h3">{s.name}</h3>
              <p className="mt-3 flex-1">{s.problem}</p>
              {s.duration && <p className="mt-4 text-sm text-muted-foreground">{s.duration}</p>}
              <p className="mt-6">
                <TextLink to={`/evaluation/${s.slug}`}>Details</TextLink>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Test it yourself" id="products">
        <ul className="grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <li key={p.name} className="card flex flex-col">
              <p className="text-sm font-medium text-muted-foreground">{p.kind}</p>
              <h3 className="h3 mt-1">{p.name}</h3>
              <p className="mt-3 flex-1">{p.text}</p>
              <p className="mt-6">
                {p.external ? (
                  <a href={p.href} className="link inline-flex items-center gap-1.5 font-medium">
                    {p.link}
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <TextLink to={p.href}>{p.link}</TextLink>
                )}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <div className="page py-10 md:py-14">
        <div className="prose-site" dangerouslySetInnerHTML={{ __html: evaluationHtml }} />
      </div>

      <Section title="Detailed service description" id="detailed">
        <p className="max-w-3xl">
          The detailed version covers each service, what we test, how an engagement runs, what the report contains,
          how we work with your data, and the limits of our work.
        </p>
        <div className="mt-6">
          <Download {...downloads.evaluation} />
        </div>
      </Section>

      <Section title="Our view" id="view">
        <p className="max-w-3xl">Our article on where independent AI evaluation stands at the end of 2026.</p>
        <p className="mt-4">
          <TextLink to={`/insights/${article.slug}`}>Read our view: {article.title}</TextLink>
        </p>
      </Section>

      <CallToAction
        title="Request a quote"
        text="Tell us which AI system you want evaluated, how it will be used, and when you need the result."
        label="Request a quote"
      />
    </>
  );
};

export default Evaluation;
