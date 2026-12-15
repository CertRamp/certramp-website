import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CKS sample questions: ORIGINAL questions written by CertRamp against the CNCF curriculum. The real
 * exam is hands-on; these questions test the knowledge behind the tasks. Not real exam content.
 */
const REF = { label: "CNCF: CKS curriculum", url: "https://github.com/cncf/curriculum" };

export const cksQuestions: PracticeQuestionSet = {
  slug: "cks",
  intro:
    "12 original CKS practice questions across the six curriculum domains. The real CKS is hands-on; these questions check the security knowledge behind the tasks, each with the answer and why the other options are wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "CKS Practice Questions (2026): Kubernetes Security",
    description: "12 free, original CKS practice questions on cluster hardening, pod security, supply chain and runtime security.",
  },
  questions: [
    {
      id: "cks-01", domain: "d1", objective: "Use network policies to restrict access", difficulty: "intermediate",
      question: "You want to deny all ingress traffic to pods in a namespace by default. What do you apply?",
      options: [
        { id: "A", text: "A NetworkPolicy with an empty podSelector and policyTypes Ingress, with no ingress rules", rationale: "Correct. It selects all pods and allows no ingress." },
        { id: "B", text: "A ResourceQuota of zero", rationale: "Limits resources, not traffic." },
        { id: "C", text: "A Service of type ClusterIP", rationale: "Does not block traffic." },
        { id: "D", text: "Deleting the namespace's ServiceAccount", rationale: "Not related to network traffic." },
      ],
      answer: "A", explanation: "Start from default deny, then allow what is needed.", reference: REF,
    },
    {
      id: "cks-02", domain: "d1", objective: "Review cluster component security", difficulty: "intermediate",
      question: "Which tool checks a cluster against the CIS Kubernetes Benchmark?",
      options: [
        { id: "A", text: "kube-bench", rationale: "Correct. It runs the CIS Benchmark checks." },
        { id: "B", text: "kubectl top", rationale: "Shows resource usage." },
        { id: "C", text: "etcdctl", rationale: "Manages etcd." },
        { id: "D", text: "kubeadm join", rationale: "Joins nodes." },
      ],
      answer: "A", explanation: "Fix the findings and re-run to confirm.", reference: REF,
    },
    {
      id: "cks-03", domain: "d2", objective: "Restrict access to the Kubernetes API", difficulty: "advanced",
      question: "Pods that never call the Kubernetes API still have a service account token mounted. What reduces this risk?",
      options: [
        { id: "A", text: "Set automountServiceAccountToken: false for those pods or their ServiceAccount", rationale: "Correct. No token, nothing to steal." },
        { id: "B", text: "Give the ServiceAccount cluster-admin", rationale: "Makes the risk much worse." },
        { id: "C", text: "Increase the pod's memory limit", rationale: "Not related." },
        { id: "D", text: "Use a NodePort Service", rationale: "Not related." },
      ],
      answer: "A", explanation: "Least privilege includes not handing out credentials that are not needed.", reference: REF,
    },
    {
      id: "cks-04", domain: "d2", objective: "Use RBAC to minimise exposure", difficulty: "intermediate",
      question: "An application only needs to read ConfigMaps in its namespace. Which RBAC setup is right?",
      options: [
        { id: "A", text: "A Role with get and list on configmaps, bound to the app's ServiceAccount with a RoleBinding", rationale: "Correct. Namespaced and minimal." },
        { id: "B", text: "A ClusterRole with all verbs on all resources", rationale: "Far too broad." },
        { id: "C", text: "Using the default ServiceAccount with admin rights", rationale: "Too broad and shared." },
        { id: "D", text: "No RBAC, just a NetworkPolicy", rationale: "NetworkPolicies do not control API access." },
      ],
      answer: "A", explanation: "Scope permissions to the namespace and the verbs needed.", reference: REF,
    },
    {
      id: "cks-05", domain: "d3", objective: "Minimise host OS footprint", difficulty: "intermediate",
      question: "Which kernel-level mechanism restricts the system calls a container can make?",
      options: [
        { id: "A", text: "seccomp profiles", rationale: "Correct. seccomp filters system calls." },
        { id: "B", text: "Resource requests", rationale: "Affect scheduling, not syscalls." },
        { id: "C", text: "Labels", rationale: "Metadata only." },
        { id: "D", text: "Liveness probes", rationale: "Check health." },
      ],
      answer: "A", explanation: "Use RuntimeDefault or a custom seccomp profile; AppArmor adds further restrictions.", reference: REF,
    },
    {
      id: "cks-06", domain: "d4", objective: "Use Pod Security Standards", difficulty: "intermediate",
      question: "How do you enforce the restricted Pod Security Standard for all pods in a namespace with built-in tooling?",
      options: [
        { id: "A", text: "Label the namespace pod-security.kubernetes.io/enforce=restricted", rationale: "Correct. Pod Security Admission enforces the standard by namespace label." },
        { id: "B", text: "Create a PodSecurityPolicy", rationale: "PodSecurityPolicy was removed from Kubernetes." },
        { id: "C", text: "Add a LimitRange", rationale: "Sets resource defaults." },
        { id: "D", text: "Use a headless Service", rationale: "Not related." },
      ],
      answer: "A", explanation: "Pod Security Admission replaced PodSecurityPolicy.", reference: REF,
    },
    {
      id: "cks-07", domain: "d4", objective: "Set appropriate security contexts", difficulty: "intermediate",
      question: "Which securityContext settings best reduce what a compromised container can do?",
      options: [
        { id: "A", text: "runAsNonRoot: true, allowPrivilegeEscalation: false, readOnlyRootFilesystem: true and dropping all capabilities", rationale: "Correct. Each removes a common attack path." },
        { id: "B", text: "privileged: true", rationale: "Gives the container nearly full host access." },
        { id: "C", text: "hostNetwork: true", rationale: "Exposes the host network." },
        { id: "D", text: "runAsUser: 0", rationale: "Runs as root." },
      ],
      answer: "A", explanation: "Hardened security contexts limit damage after a compromise.", reference: REF,
    },
    {
      id: "cks-08", domain: "d4", objective: "Manage Kubernetes secrets", difficulty: "advanced",
      question: "Secrets are stored in etcd. What protects them if someone obtains an etcd backup?",
      options: [
        { id: "A", text: "Encryption at rest configured on the API server with an EncryptionConfiguration", rationale: "Correct. Without it, secrets are only Base64-encoded in etcd." },
        { id: "B", text: "Base64 encoding", rationale: "Encoding is not encryption." },
        { id: "C", text: "A NetworkPolicy", rationale: "Does not protect stored data." },
        { id: "D", text: "Labels on the secret", rationale: "Metadata only." },
      ],
      answer: "A", explanation: "Enable encryption at rest and protect etcd backups.", reference: REF,
    },
    {
      id: "cks-09", domain: "d5", objective: "Scan images for known vulnerabilities", difficulty: "foundation",
      question: "Which tool scans container images for known vulnerabilities?",
      options: [
        { id: "A", text: "Trivy", rationale: "Correct. Trivy scans images for CVEs." },
        { id: "B", text: "kube-proxy", rationale: "Handles Service networking." },
        { id: "C", text: "CoreDNS", rationale: "Provides DNS." },
        { id: "D", text: "kubelet", rationale: "Runs pods on nodes." },
      ],
      answer: "A", explanation: "Scan in the pipeline and before deployment.", reference: REF,
    },
    {
      id: "cks-10", domain: "d5", objective: "Use admission control to enforce policy", difficulty: "advanced",
      question: "Only images from your company registry may run in the cluster. Where is this best enforced?",
      options: [
        { id: "A", text: "In an admission controller or policy engine that rejects pods with images from other registries", rationale: "Correct. Admission control stops non-compliant pods before they run." },
        { id: "B", text: "In a README for developers", rationale: "Not enforced." },
        { id: "C", text: "In the pod's liveness probe", rationale: "Runs after the pod starts." },
        { id: "D", text: "In a Service definition", rationale: "Not related to images." },
      ],
      answer: "A", explanation: "Admission control is the enforcement point for supply chain policies.", reference: REF,
    },
    {
      id: "cks-11", domain: "d6", objective: "Detect malicious activity at runtime", difficulty: "intermediate",
      question: "Which tool detects suspicious behaviour such as a shell spawned inside a container at runtime?",
      options: [
        { id: "A", text: "Falco", rationale: "Correct. Falco detects runtime events using rules." },
        { id: "B", text: "Helm", rationale: "Package manager." },
        { id: "C", text: "kubeadm", rationale: "Cluster bootstrapping." },
        { id: "D", text: "Kustomize", rationale: "Manifest customisation." },
      ],
      answer: "A", explanation: "Runtime detection complements prevention controls.", reference: REF,
    },
    {
      id: "cks-12", domain: "d6", objective: "Perform auditing", difficulty: "advanced",
      question: "You must record who deleted a Secret through the API. What has to be configured?",
      options: [
        { id: "A", text: "Kubernetes audit logging with a policy that records Secret deletions", rationale: "Correct. Audit logs record API requests and who made them." },
        { id: "B", text: "Container logs of the deleted pod", rationale: "Do not show API calls." },
        { id: "C", text: "A higher log level for kube-proxy", rationale: "Not API auditing." },
        { id: "D", text: "Node metrics", rationale: "Not request history." },
      ],
      answer: "A", explanation: "Audit policy and log backend are set on the API server.", reference: REF,
    },
  ],
};
