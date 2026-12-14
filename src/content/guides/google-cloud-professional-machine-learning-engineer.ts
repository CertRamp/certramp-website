import type { ExamGuide } from "@/config/types";

/**
 * Google Cloud Professional Machine Learning Engineer exam guide. Exam facts come from the verified `exam`
 * record in src/config/certifications.ts; sections, weights and product names from Google's current
 * exam guide PDF (checked 2026-12-14), which reflects the move from Vertex AI to Gemini Enterprise Agent Platform.
 */
export const gcpPmleGuide: ExamGuide = {
  slug: "google-cloud-professional-machine-learning-engineer",
  summary:
    "Google Cloud Professional Machine Learning Engineer certifies that you can design, build, deploy and monitor ML and generative AI solutions on Google Cloud. The exam has 50 to 60 multiple-choice questions in 2 hours. The largest sections are scaling prototypes into ML models (about 21%) and serving and scaling models (about 20%). Google updated the exam for the move from Vertex AI to Gemini Enterprise Agent Platform, so make sure your study material uses the new exam guide.",
  whoFor: [
    "ML engineers who build and run models on Google Cloud",
    "Data scientists moving from notebooks to production ML",
    "Data and platform engineers who support ML pipelines and model serving",
  ],
  sections: [
    {
      id: "what-the-exam-tests",
      heading: "What the exam actually tests",
      paragraphs: [
        "The exam guide has six sections: architecting low-code AI solutions (about 13%); collaborating within and across teams to manage data and models (about 16%); scaling prototypes into ML models (about 21%); serving and scaling models (about 20%); automating and orchestrating ML pipelines (about 18%); and monitoring AI solutions (about 13%).",
        "Almost three fifths of the exam is about production: training at scale, serving, pipelines and retraining. Expect scenario questions that ask for the most suitable Google Cloud service given constraints on cost, latency, effort and team skills, not questions about ML theory alone.",
      ],
    },
    {
      id: "what-changed",
      heading: "What changed in the new exam",
      paragraphs: [
        "Google states that the exam was updated for the transition from Vertex AI to Gemini Enterprise Agent Platform, for changes to Google Cloud's data and analytics stack, and to prioritise Google Cloud native solutions. Older material that is organised around Vertex AI product names can still teach the concepts, but check every service name against the new exam guide.",
        "Services the guide names include BigQuery ML; on Agent Platform, AutoML, Workbench, Colab Enterprise, Model Garden, Feature Store, Experiments, ML Metadata, Pipelines, Model Registry, Inference and Model Monitoring; foundation models such as Gemini; AI APIs such as Document AI and Vision; Dataflow; Kubeflow Pipelines; GKE and Cloud Run; and Model Armor for AI security.",
      ],
    },
    {
      id: "exam-structure",
      heading: "How the exam is structured",
      paragraphs: [
        "The exam has 50 to 60 multiple-choice questions in 2 hours. It is available online-proctored or at a testing center, in English and Japanese. The registration fee is $200 plus tax where applicable, and the certification is valid for two years.",
        "There are no prerequisites. Google recommends three or more years of industry experience, including at least one year designing and managing solutions on Google Cloud.",
      ],
    },
    {
      id: "study-plan",
      heading: "A five-step preparation plan",
      steps: [
        {
          title: "Start with the decision map",
          body: "Know when to use an AI API, a foundation model, BigQuery ML, AutoML or custom training.",
        },
        {
          title: "Follow one model end to end",
          body: "Data preparation, experiments, training, registry, deployment, monitoring and retraining on Agent Platform.",
        },
        {
          title: "Learn serving trade-offs",
          body: "Online versus batch inference, scaling, latency, hardware and cost.",
        },
        {
          title: "Build a pipeline",
          body: "Automate training and deployment with Pipelines and know when retraining should trigger.",
        },
        {
          title: "Cover responsible AI and monitoring",
          body: "Drift, skew, evaluation, risks to AI solutions and protecting generative AI apps.",
        },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Common preparation mistakes",
      bullets: [
        "Studying only ML theory: the exam is about choosing and operating Google Cloud services.",
        "Choosing custom training when an AI API, a foundation model or BigQuery ML meets the requirement with less effort.",
        "Learning old Vertex AI names without mapping them to the current exam guide.",
        "Ignoring cost and latency constraints in the question; they usually decide the answer.",
        "Treating monitoring as an afterthought, although it is a full section of the exam.",
      ],
    },
  ],
  faq: [
    {
      question: "How many questions does the exam have?",
      answer: "50 to 60 multiple-choice questions in 2 hours.",
    },
    {
      question: "Is the exam still about Vertex AI?",
      answer:
        "Google updated the exam for the transition from Vertex AI to Gemini Enterprise Agent Platform. Use the new exam guide to check which products are covered.",
    },
    {
      question: "How much does the exam cost?",
      answer: "$200 plus tax where applicable. The certification is valid for two years.",
    },
    {
      question: "Are CertRamp's questions real exam questions?",
      answer:
        "No. All CertRamp questions are original practice questions written against Google's published exam guide. They are not taken from the real exam.",
    },
  ],
  seo: {
    title: "Google Cloud ML Engineer Exam Guide 2026 (PMLE)",
    description:
      "Google Cloud Professional Machine Learning Engineer guide: six sections with weights, 50-60 questions in 2 hours, what changed with Gemini Enterprise Agent Platform.",
  },
  published: "2026-12-14",
  updated: "2026-12-14",
};
