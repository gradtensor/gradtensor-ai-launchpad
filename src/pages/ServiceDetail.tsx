import { useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import { CallToAction, PageHeader, Section, TextLink } from "@/components/Blocks";
import { getService } from "@/lib/evaluation-offer";
import NotFound from "./NotFound";

/** One evaluation service in detail, at /evaluation/<slug>. */
const ServiceDetail = () => {
  const { slug = "" } = useParams();
  const s = getService(slug);
  if (!s) return <NotFound />;
  return (
    <>
      <Seo title={s.name} description={`${s.problem} ${s.summary[0]}`.slice(0, 300)} path={`/evaluation/${s.slug}`} />

      <PageHeader title={s.name}>
        <p>{s.problem}</p>
      </PageHeader>

      <Section>
        <div className="max-w-3xl space-y-4">
          {s.summary.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>

        {s.getList && (
          <>
            <h2 className="h3 mt-10">What you get</h2>
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-6">
              {s.getList.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </>
        )}

        {s.duration && (
          <>
            <h2 className="h3 mt-10">How long it takes</h2>
            <p className="mt-4">{s.duration}. All services are fixed-fee and quoted per engagement.</p>
          </>
        )}

        {s.india && (
          <>
            <h2 className="h3 mt-10">For organisations in India</h2>
            <p className="mt-4 max-w-3xl">This service helps banks, NBFCs, asset reconstruction companies and the AI vendors that sell to them meet {s.india}</p>
          </>
        )}

        {s.note && <p className="mt-10 max-w-3xl">{s.note}</p>}

        <p className="mt-10">
          <TextLink to="/evaluation">All evaluation services</TextLink>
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

export default ServiceDetail;
