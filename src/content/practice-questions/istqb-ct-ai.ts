import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free ISTQB CT-AI v2.0 sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "ISTQB: CT-AI v2.0 FAQ and syllabus",
  url: "https://istqb.org/help/ct-ai-v2/",
};

export const istqbCtAiQuestions: PracticeQuestionSet = {
  slug: "istqb-ct-ai",
  intro:
    "12 original CT-AI v2.0 practice questions across the seven syllabus chapters. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "ISTQB CT-AI v2.0 Practice Questions with Answers (2026)",
    description:
      "12 free, original ISTQB AI Testing practice questions on ML metrics, overfitting, drift, metamorphic testing, red teaming and data testing.",
  },
  questions: [
    {
      id: "ctai-01",
      domain: "d1",
      objective: "Introduction to Artificial Intelligence",
      difficulty: "foundation",
      question:
        "A system recognizes traffic signs very reliably but can do nothing else. Which type of AI is it?",
      options: [
        {
          id: "A",
          text: "General AI",
          rationale:
            "General AI could solve many different tasks like a human.",
        },
        {
          id: "B",
          text: "Narrow AI",
          rationale:
            "Correct. Narrow AI is specialized in a limited task; all current systems are narrow AI.",
        },
        {
          id: "C",
          text: "Super AI",
          rationale:
            "Super AI would exceed human abilities in all areas and does not exist.",
        },
        {
          id: "D",
          text: "A rule-based expert system",
          rationale:
            "Recognition at this quality relies on learned models, not handwritten rules.",
        },
      ],
      answer: "B",
      explanation: "The syllabus distinguishes narrow, general and super AI.",
      reference: REF,
    },
    {
      id: "ctai-02",
      domain: "d2",
      objective: "Quality Characteristics for AI-Based Systems",
      difficulty: "foundation",
      question:
        "A bank must be able to explain to customers why an AI model rejected their loan application. Which quality characteristic matters most?",
      options: [
        {
          id: "A",
          text: "Efficiency",
          rationale: "Efficiency concerns resource use.",
        },
        {
          id: "B",
          text: "Portability",
          rationale: "Portability concerns moving between environments.",
        },
        {
          id: "C",
          text: "Explainability",
          rationale:
            "Correct. Explainability means making clear how the system reached a decision.",
        },
        {
          id: "D",
          text: "Flexibility",
          rationale: "Flexibility concerns adapting to new situations.",
        },
      ],
      answer: "C",
      explanation:
        "AI-specific characteristics also include transparency, freedom from bias, autonomy and adaptability.",
      reference: REF,
    },
    {
      id: "ctai-03",
      domain: "d3",
      objective: "Machine Learning",
      difficulty: "intermediate",
      question:
        "A fraud model produces 40 true positives, 10 false positives, 20 false negatives and 930 true negatives. What is its precision?",
      options: [
        { id: "A", text: "0.67", rationale: "This is recall: 40 / (40 + 20)." },
        {
          id: "B",
          text: "0.97",
          rationale: "This is accuracy: (40 + 930) / 1000.",
        },
        { id: "C", text: "0.73", rationale: "This is roughly the F1 score." },
        {
          id: "D",
          text: "0.80",
          rationale: "Correct. Precision = TP / (TP + FP) = 40 / 50 = 0.80.",
        },
      ],
      answer: "D",
      explanation:
        "Precision measures how many positive predictions are correct; recall measures how many actual positives are found.",
      reference: REF,
    },
    {
      id: "ctai-04",
      domain: "d3",
      objective: "Machine Learning",
      difficulty: "intermediate",
      question:
        "Only 1% of transactions are fraud. A model always predicts 'no fraud' and reaches 99% accuracy. What follows?",
      options: [
        {
          id: "A",
          text: "Accuracy is misleading with imbalanced classes; recall and precision for the fraud class matter more",
          rationale:
            "Correct. The model finds no fraud at all; its recall is 0.",
        },
        {
          id: "B",
          text: "The model is excellent",
          rationale: "It never detects fraud.",
        },
        {
          id: "C",
          text: "Accuracy is always the most important metric",
          rationale: "The right metric depends on the use case.",
        },
        {
          id: "D",
          text: "The precision is 99%",
          rationale:
            "With no positive predictions, precision is not meaningful.",
        },
      ],
      answer: "A",
      explanation: "Choose metrics based on the cost of each type of error.",
      reference: REF,
    },
    {
      id: "ctai-05",
      domain: "d3",
      objective: "Machine Learning",
      difficulty: "intermediate",
      question:
        "A data scientist tunes hyperparameters until the model performs best on the test data set. What is the problem?",
      options: [
        {
          id: "A",
          text: "Nothing; this is what test data is for",
          rationale: "Test data should stay independent.",
        },
        {
          id: "B",
          text: "The test data indirectly influences the model, so measured performance is too optimistic; validation data should be used for tuning",
          rationale:
            "Correct. Test data is for the final, independent evaluation.",
        },
        {
          id: "C",
          text: "Hyperparameters must never be tuned",
          rationale: "Tuning is part of training.",
        },
        {
          id: "D",
          text: "Test data sets are always too small",
          rationale: "Size is not the core problem.",
        },
      ],
      answer: "B",
      explanation:
        "Training data is for learning, validation data for tuning and test data for final evaluation.",
      reference: REF,
    },
    {
      id: "ctai-06",
      domain: "d3",
      objective: "Machine Learning",
      difficulty: "intermediate",
      question:
        "A company wants an LLM to answer questions about current internal policies without retraining. Which approach fits?",
      options: [
        {
          id: "A",
          text: "Training a model from scratch",
          rationale: "This is costly and unnecessary.",
        },
        {
          id: "B",
          text: "Increasing temperature",
          rationale: "Temperature affects randomness, not knowledge.",
        },
        {
          id: "C",
          text: "Retrieval-augmented generation, which retrieves relevant documents at run time",
          rationale:
            "Correct. RAG adds current knowledge without changing model weights.",
        },
        {
          id: "D",
          text: "Deleting the base model's training data",
          rationale: "This is neither possible nor useful.",
        },
      ],
      answer: "C",
      explanation:
        "When testing RAG, retrieval quality and faithfulness to sources also matter.",
      reference: REF,
    },
    {
      id: "ctai-07",
      domain: "d4",
      objective: "Testing AI-Based Systems",
      difficulty: "intermediate",
      question:
        "A recommender keeps learning from user clicks in production. What does this mean for testing?",
      options: [
        {
          id: "A",
          text: "It only needs testing once before release",
          rationale: "Its behavior keeps changing after release.",
        },
        {
          id: "B",
          text: "It cannot be tested",
          rationale: "It can be tested, but continuously.",
        },
        {
          id: "C",
          text: "It must be tested like a conventional system",
          rationale: "Adaptive behavior requires additional measures.",
        },
        {
          id: "D",
          text: "As an adaptive system, it needs ongoing testing and monitoring in production",
          rationale:
            "Correct. Locked systems do not change after release; adaptive ones do.",
        },
      ],
      answer: "D",
      explanation:
        "Regression tests and monitoring of metrics in production help detect degradation or manipulation.",
      reference: REF,
    },
    {
      id: "ctai-08",
      domain: "d4",
      objective: "Testing AI-Based Systems",
      difficulty: "intermediate",
      question:
        "A team deliberately tries to make a chatbot produce harmful answers, for example through clever rephrasing and role play. What is this called?",
      options: [
        {
          id: "A",
          text: "Red teaming",
          rationale:
            "Correct. Red teaming looks for weaknesses and unwanted behavior like an attacker.",
        },
        {
          id: "B",
          text: "Back-to-back testing",
          rationale: "This compares two systems with the same inputs.",
        },
        {
          id: "C",
          text: "Load testing",
          rationale: "This checks behavior under high load.",
        },
        {
          id: "D",
          text: "Component testing",
          rationale: "This checks individual building blocks.",
        },
      ],
      answer: "A",
      explanation:
        "Red teaming is important for generative AI to find prompt injection, jailbreaks and data leakage.",
      reference: REF,
    },
    {
      id: "ctai-09",
      domain: "d5",
      objective: "Input Data Testing for Machine Learning Systems",
      difficulty: "foundation",
      question:
        "A face recognition model performs much worse for one demographic group. What is a likely cause, and how is it tested?",
      options: [
        {
          id: "A",
          text: "Slow hardware; a performance test reveals it",
          rationale: "Speed does not explain group-specific differences.",
        },
        {
          id: "B",
          text: "Imbalanced training data; compare metrics separately for each group",
          rationale:
            "Correct. Bias in data leads to bias in the model and shows in group comparisons.",
        },
        {
          id: "C",
          text: "The model is too large",
          rationale: "Model size is not the typical cause.",
        },
        {
          id: "D",
          text: "The test data is too new",
          rationale: "Data age does not explain group differences.",
        },
      ],
      answer: "B",
      explanation: "Bias can come from sampling, historical data or labeling.",
      reference: REF,
    },
    {
      id: "ctai-10",
      domain: "d6",
      objective: "Model Testing for Machine Learning Systems",
      difficulty: "intermediate",
      question:
        "An image classifier should still recognize a cat when the image is slightly rotated. Which test technique uses this relationship?",
      options: [
        {
          id: "A",
          text: "A/B testing",
          rationale: "A/B testing compares variants with real users.",
        },
        {
          id: "B",
          text: "Load testing",
          rationale: "This concerns performance under load.",
        },
        {
          id: "C",
          text: "Metamorphic testing",
          rationale:
            "Correct. Follow-up inputs are derived from a source input with a known relationship between outputs.",
        },
        {
          id: "D",
          text: "Back-to-back testing",
          rationale: "This compares two systems.",
        },
      ],
      answer: "C",
      explanation:
        "Metamorphic testing helps when no complete test oracle is available.",
      reference: REF,
    },
    {
      id: "ctai-11",
      domain: "d6",
      objective: "Model Testing for Machine Learning Systems",
      difficulty: "foundation",
      question:
        "A model reaches 99% accuracy on training data but only 70% on new test data. What is most likely happening?",
      options: [
        {
          id: "A",
          text: "Underfitting",
          rationale: "Underfitting would show weak training performance too.",
        },
        {
          id: "B",
          text: "Concept drift",
          rationale: "Drift describes changes over time in production.",
        },
        {
          id: "C",
          text: "A perfectly tuned model",
          rationale: "The large gap contradicts this.",
        },
        {
          id: "D",
          text: "Overfitting",
          rationale:
            "Correct. The model memorized the training data and generalizes poorly.",
        },
      ],
      answer: "D",
      explanation:
        "More diverse data, regularization or early stopping help against overfitting.",
      reference: REF,
    },
    {
      id: "ctai-12",
      domain: "d7",
      objective: "Machine Learning Development Testing",
      difficulty: "intermediate",
      question:
        "A model performs well in development but much worse after deployment to production. What should deployment testing check?",
      options: [
        {
          id: "A",
          text: "Whether production uses the same model version and the same data preprocessing as training",
          rationale:
            "Correct. Differences in version, preprocessing or environment are common causes.",
        },
        {
          id: "B",
          text: "Only the user interface colors",
          rationale: "Colors do not explain worse model results.",
        },
        {
          id: "C",
          text: "Whether the model was good in development",
          rationale: "This is already known.",
        },
        {
          id: "D",
          text: "Whether the developers were on holiday",
          rationale: "This is not a technical cause.",
        },
      ],
      answer: "A",
      explanation:
        "Deployment tests also cover dependencies, interfaces, response time and resource use.",
      reference: REF,
    },
  ],
};
