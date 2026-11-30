import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free Certified Kubernetes Application Developer (CKAD) sample questions: ORIGINAL questions written by CertRamp against the
 * published exam outline. Not taken from the paid practice exams, not recalled exam content
 * and not presented as real exam questions.
 */
const REF = {
  label: "Linux Foundation: CKAD",
  url: "https://training.linuxfoundation.org/certification/certified-kubernetes-application-developer-ckad/",
};

export const ckadQuestions: PracticeQuestionSet = {
  slug: "ckad",
  intro:
    "12 original CKAD practice questions across all five domains to check your understanding. The real exam is hands-on, so use them alongside practice in a cluster. Each one comes with the answer, a short explanation and the reason every other option is wrong.",
  published: "2026-11-30",
  updated: "2026-11-30",
  seo: {
    title: "CKAD Practice Questions with Answers (2026)",
    description:
      "12 free, original CKAD practice questions on Pods, Deployments, probes, ConfigMaps, Secrets, Services and NetworkPolicies, each fully explained.",
  },
  questions: [
    {
      id: "ckad-01",
      domain: "d1",
      objective:
        "Choose and use the right workload resource (Deployment, DaemonSet, CronJob, etc.)",
      difficulty: "foundation",
      question:
        "A task must run a backup container every night at 2:00. Which resource fits?",
      options: [
        {
          id: "A",
          text: "Deployment",
          rationale: "Deployments keep Pods running continuously.",
        },
        {
          id: "B",
          text: "DaemonSet",
          rationale: "DaemonSets run one Pod per node.",
        },
        {
          id: "C",
          text: "CronJob",
          rationale: "Correct. CronJobs run Jobs on a schedule.",
        },
        {
          id: "D",
          text: "Service",
          rationale: "Services expose Pods on the network.",
        },
      ],
      answer: "C",
      explanation: 'Schedule format: "0 2 * * *".',
      reference: REF,
    },
    {
      id: "ckad-02",
      domain: "d1",
      objective:
        "Understand multi-container Pod design patterns (e.g. sidecar, init and others)",
      difficulty: "intermediate",
      question:
        "A Pod must wait until a database is reachable before the main container starts. Which pattern fits?",
      options: [
        {
          id: "A",
          text: "A larger memory limit",
          rationale: "Limits do not affect start order.",
        },
        {
          id: "B",
          text: "A second replica",
          rationale: "Replicas do not change start order.",
        },
        {
          id: "C",
          text: "A NodePort Service",
          rationale: "Services do not control startup order.",
        },
        {
          id: "D",
          text: "An init container that checks the database and exits when it is ready",
          rationale:
            "Correct. Init containers run to completion before app containers start.",
        },
      ],
      answer: "D",
      explanation: "Readiness probes control traffic, not startup order.",
      reference: REF,
    },
    {
      id: "ckad-03",
      domain: "d2",
      objective: "Understand Deployments and how to perform rolling updates",
      difficulty: "intermediate",
      question:
        "After updating a Deployment's image, the new Pods crash. How can you return to the previous version quickly?",
      options: [
        {
          id: "A",
          text: "Delete the namespace",
          rationale: "This removes everything.",
        },
        {
          id: "B",
          text: "kubectl rollout undo deployment/<name>",
          rationale: "Correct. It rolls back to the previous revision.",
        },
        {
          id: "C",
          text: "kubectl scale --replicas=0",
          rationale: "This stops the app.",
        },
        {
          id: "D",
          text: "Restart the node",
          rationale: "This does not change the image.",
        },
      ],
      answer: "B",
      explanation: "kubectl rollout history shows revisions.",
      reference: REF,
    },
    {
      id: "ckad-04",
      domain: "d2",
      objective: "Use the Helm package manager to deploy existing packages",
      difficulty: "foundation",
      question: "Which command installs a Helm chart as a release named web?",
      options: [
        {
          id: "A",
          text: "helm install web <chart>",
          rationale: "Correct. helm install creates a release from a chart.",
        },
        {
          id: "B",
          text: "kubectl helm web",
          rationale: "This is not a valid command.",
        },
        {
          id: "C",
          text: "helm delete web",
          rationale: "This removes a release.",
        },
        {
          id: "D",
          text: "kubectl apply -f helm",
          rationale: "This does not install a chart.",
        },
      ],
      answer: "A",
      explanation: "helm upgrade --install works for install-or-upgrade.",
      reference: REF,
    },
    {
      id: "ckad-05",
      domain: "d3",
      objective: "Implement probes and health checks",
      difficulty: "intermediate",
      question:
        "A container sometimes hangs and stops responding, but the process keeps running. What makes Kubernetes restart it automatically?",
      options: [
        {
          id: "A",
          text: "A readiness probe",
          rationale:
            "Readiness removes the Pod from Service endpoints but does not restart it.",
        },
        {
          id: "B",
          text: "A ConfigMap",
          rationale: "ConfigMaps store configuration.",
        },
        {
          id: "C",
          text: "A NetworkPolicy",
          rationale: "NetworkPolicies control traffic.",
        },
        {
          id: "D",
          text: "A liveness probe",
          rationale:
            "Correct. A failing liveness probe causes a container restart.",
        },
      ],
      answer: "D",
      explanation:
        "Startup probes help slow-starting apps avoid premature restarts.",
      reference: REF,
    },
    {
      id: "ckad-06",
      domain: "d3",
      objective: "Utilize container logs",
      difficulty: "foundation",
      question:
        "How do you view logs of the previous, crashed instance of a container?",
      options: [
        {
          id: "A",
          text: "kubectl logs <pod> --previous",
          rationale:
            "Correct. --previous shows logs from the last terminated container.",
        },
        {
          id: "B",
          text: "kubectl describe node",
          rationale: "This shows node details.",
        },
        { id: "C", text: "kubectl get svc", rationale: "This lists Services." },
        {
          id: "D",
          text: "kubectl delete pod",
          rationale: "This deletes the Pod.",
        },
      ],
      answer: "A",
      explanation: "Use -c <container> for multi-container Pods.",
      reference: REF,
    },
    {
      id: "ckad-07",
      domain: "d4",
      objective: "Application Environment, Configuration and Security",
      difficulty: "intermediate",
      question:
        "An application needs a database password as an environment variable without storing it in the Pod manifest in plain text. What should you use?",
      options: [
        {
          id: "A",
          text: "A label",
          rationale: "Labels are metadata for selection.",
        },
        {
          id: "B",
          text: "An annotation with the password",
          rationale: "Annotations are visible metadata.",
        },
        {
          id: "C",
          text: "A Secret referenced with valueFrom.secretKeyRef",
          rationale:
            "Correct. Secrets keep sensitive data out of the manifest.",
        },
        {
          id: "D",
          text: "The container image name",
          rationale: "Images should not contain secrets.",
        },
      ],
      answer: "C",
      explanation:
        "Secrets are base64-encoded by default; enable encryption at rest for stronger protection.",
      reference: REF,
    },
    {
      id: "ckad-08",
      domain: "d4",
      objective: "Application Environment, Configuration and Security",
      difficulty: "intermediate",
      question:
        "A container must not run as root. Where do you configure this?",
      options: [
        {
          id: "A",
          text: "In the Service spec",
          rationale: "Services do not configure container users.",
        },
        {
          id: "B",
          text: "In a securityContext with runAsNonRoot: true and runAsUser",
          rationale:
            "Correct. securityContext controls user and privilege settings.",
        },
        {
          id: "C",
          text: "In a ConfigMap",
          rationale: "ConfigMaps hold configuration data.",
        },
        {
          id: "D",
          text: "In the Ingress",
          rationale: "Ingress handles HTTP routing.",
        },
      ],
      answer: "B",
      explanation:
        "Also consider allowPrivilegeEscalation: false and readOnlyRootFilesystem.",
      reference: REF,
    },
    {
      id: "ckad-09",
      domain: "d4",
      objective: "Application Environment, Configuration and Security",
      difficulty: "intermediate",
      question:
        "Pods in a namespace keep consuming too much CPU. How do you ensure each container gets sensible defaults if none are specified?",
      options: [
        {
          id: "A",
          text: "A LimitRange in the namespace",
          rationale: "Correct. LimitRange sets default requests and limits.",
        },
        {
          id: "B",
          text: "A NodePort",
          rationale: "NodePorts expose Services.",
        },
        {
          id: "C",
          text: "A PersistentVolume",
          rationale: "PVs provide storage.",
        },
        { id: "D", text: "A CronJob", rationale: "CronJobs schedule work." },
      ],
      answer: "A",
      explanation: "ResourceQuota limits the total for the namespace.",
      reference: REF,
    },
    {
      id: "ckad-10",
      domain: "d5",
      objective: "Services and Networking",
      difficulty: "foundation",
      question:
        "Which Service type exposes Pods only inside the cluster with a stable virtual IP?",
      options: [
        {
          id: "A",
          text: "NodePort",
          rationale: "NodePort also exposes a port on each node.",
        },
        {
          id: "B",
          text: "LoadBalancer",
          rationale: "LoadBalancer exposes externally.",
        },
        {
          id: "C",
          text: "ExternalName",
          rationale: "ExternalName maps to a DNS name.",
        },
        {
          id: "D",
          text: "ClusterIP",
          rationale: "Correct. ClusterIP is internal and the default type.",
        },
      ],
      answer: "D",
      explanation: "Selectors must match Pod labels for endpoints to appear.",
      reference: REF,
    },
    {
      id: "ckad-11",
      domain: "d5",
      objective: "Services and Networking",
      difficulty: "intermediate",
      question:
        "A Service has no endpoints, although Pods are running. What is the most likely cause?",
      options: [
        {
          id: "A",
          text: "The cluster has too many nodes",
          rationale: "Node count does not remove endpoints.",
        },
        {
          id: "B",
          text: "The Service selector does not match the Pod labels",
          rationale:
            "Correct. Endpoints are created only for Pods matching the selector.",
        },
        {
          id: "C",
          text: "The Pods have resource limits",
          rationale: "Limits do not affect endpoints.",
        },
        {
          id: "D",
          text: "The namespace has a LimitRange",
          rationale: "LimitRange does not affect endpoints.",
        },
      ],
      answer: "B",
      explanation:
        "Also check readiness probes, because unready Pods are not added as endpoints.",
      reference: REF,
    },
    {
      id: "ckad-12",
      domain: "d5",
      objective: "Services and Networking",
      difficulty: "intermediate",
      question:
        "Only Pods labeled app=frontend may connect to Pods labeled app=api on port 8080. What should you create?",
      options: [
        {
          id: "A",
          text: "An Ingress",
          rationale: "Ingress routes external HTTP traffic.",
        },
        {
          id: "B",
          text: "A ConfigMap",
          rationale: "ConfigMaps hold configuration.",
        },
        {
          id: "C",
          text: "A NetworkPolicy selecting app=api with an ingress rule from app=frontend on port 8080",
          rationale: "Correct. NetworkPolicies restrict Pod traffic.",
        },
        {
          id: "D",
          text: "A ServiceAccount",
          rationale: "ServiceAccounts provide Pod identity.",
        },
      ],
      answer: "C",
      explanation: "The cluster's network plugin must support NetworkPolicies.",
      reference: REF,
    },
  ],
};
