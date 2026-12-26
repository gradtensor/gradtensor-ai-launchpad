/**
 * What GradTensor offers on the evaluation page: the services, each with its own detail page at
 * /evaluation/<slug>, and the products people can use themselves. The words come from
 * content/evaluation-services-v1.0.md as it stood on 26 December 2026, when the page was turned
 * into cards; change them here, and keep the detailed PDF in step.
 */

export type Service = {
  slug: string;
  name: string;
  /** The problem the service answers, as the card's first line. */
  problem: string;
  /** The service in a few sentences, on its detail page. */
  summary: string[];
  getList?: string[];
  duration?: string;
  /** What it helps organisations in India meet, on its detail page. */
  india?: string;
  /** A closing note on its detail page. */
  note?: string;
};

export const services: Service[] = [
  {
    slug: "vendor-readiness-check",
    name: "Vendor Readiness Check",
    problem: "You need to choose an AI vendor or model, but the demos cannot tell you which one will work on your data.",
    summary: [
      "We will test each option on your own data and the cases that matter to you, so that you can choose on evidence rather than on a demo. For a vendor preparing for a customer’s review, we will test its claims in the same way.",
    ],
    getList: [
      "The vendor’s claims tested on fresh data",
      "Security testing against common attacks",
      "A verdict memo: ready, ready with conditions, or not ready",
    ],
    duration: "2 to 3 weeks",
    india: "RBI expectations for validating third-party models, including where model internals are not shared.",
  },
  {
    slug: "full-system-validation",
    name: "Full System Validation",
    problem: "You have built an AI system, but you are not sure it is ready for production.",
    summary: [
      "We will test it the way your customers and attackers will use it, and we will give you a clear verdict, the failures that matter and what to fix before you launch. It also suits a system that is already live but has never been tested independently.",
    ],
    getList: [
      "Everything in the Vendor Readiness Check",
      "Test sets built for your use, with checked grading",
      "Margins of error, not just a single number",
      "A full evaluation report",
    ],
    duration: "4 to 6 weeks",
    india: "RBI model risk management expectations for independent validation before or after go-live.",
  },
  {
    slug: "failure-diagnosis",
    name: "Failure Diagnosis",
    problem: "Your AI system was working well, but its results have got worse and you do not know why.",
    summary: [
      "We will find the cause, whether it is changed data, new vocabulary, poor labels or a changed model. We will then recommend the fix, and retest the system after your team has made it.",
    ],
    getList: [
      "The cause measured and explained",
      "A clean test set to measure against",
      "The recommended fix",
      "A retest once your team has made it",
    ],
    duration: "Quoted after a first look at the system and its data",
    india: "RBI expectations for revalidating a model when its performance changes.",
  },
  {
    slug: "ongoing-release-testing",
    name: "Ongoing Release Testing",
    problem: "If your AI system starts to slip, you will not know until your customers tell you.",
    summary: [
      "We will set up monitoring, and a test set that you can rerun after every change, so that you hear about problems before your customers do.",
    ],
    getList: [
      "Every new version tested against the same fixed baseline before release",
      "Drift alerts",
      "A quarterly summary for your risk committee",
    ],
    duration: "Monthly or quarterly",
    india: "RBI expectations for ongoing monitoring and revalidation as models change.",
  },
  {
    slug: "cert-in-audit-readiness",
    name: "CERT-In audit readiness",
    problem: "Your AI system will need a CERT-In AI security audit in India, and you want to go into it prepared.",
    summary: [
      "For organisations whose AI systems will need a CERT-In AI security audit. We assess your system against the guidelines before the audit, test it, and help you close gaps, so you go into the audit prepared.",
      "We do not perform the audit itself, which must be done by a CERT-In empanelled organisation.",
    ],
  },
  {
    slug: "evaluation-engineering",
    name: "AI evaluation engineering",
    problem: "You need evaluation built into how your team develops AI, not a one-off verdict.",
    summary: [
      "We work inside your team to define what good means for your system, build the test sets and tests that measure it, set the gates a model must pass before each release, and use the evidence to choose models on quality, cost and speed. Your team owns the result and keeps running it after we leave.",
    ],
    note: "This is a separate service from independent evaluation. We never independently evaluate a system we helped build or test as part of an evaluation engineering engagement.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export type Product = {
  name: string;
  kind: string;
  text: string;
  href: string;
  link: string;
  external: boolean;
};

export const products: Product[] = [
  {
    name: "AI Assistant Test Kit",
    kind: "Digital product",
    text: "115 test messages and a scoring workbook for checking a customer-facing chat assistant yourself, with an India language pack and a pack for assistants that answer from a business’s documents. A first check you run yourself, not a certification.",
    href: "https://gradtensor.gumroad.com/l/ai-assistant-test-kit",
    link: "Get the kit on Gumroad",
    external: true,
  },
  {
    name: "Recorded agent test run",
    kind: "Free",
    text: "A recorded run of the try-it agent in our AI Agent Evaluation Kit, with every test, reply and tool call, so you can see how an agent is tested before it goes live.",
    href: "/agent-evaluation-kit",
    link: "See the recorded run",
    external: false,
  },
];
