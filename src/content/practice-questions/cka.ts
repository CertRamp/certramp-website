import type { PracticeQuestionSet } from "@/config/types";

/**
 * Free CKA sample questions: ORIGINAL questions written by CertRamp against the CNCF curriculum. The real
 * exam is hands-on; these questions test the knowledge behind the tasks. Not real exam content.
 */
const REF = { label: "CNCF: CKA curriculum", url: "https://github.com/cncf/curriculum" };

export const ckaQuestions: PracticeQuestionSet = {
  slug: "cka",
  intro:
    "12 original CKA practice questions across the five curriculum domains, weighted towards troubleshooting like the real exam. The real CKA is hands-on; these questions check the knowledge behind the tasks, each with the answer and why the other options are wrong.",
  published: "2026-12-15",
  updated: "2026-12-15",
  seo: {
    title: "CKA Practice Questions (2026): Kubernetes Administrator",
    description: "12 free, original CKA practice questions on troubleshooting, cluster setup, networking, workloads and storage.",
  },
  questions: [
    {
      id: "cka-01", domain: "d1", objective: "Troubleshoot clusters and nodes", difficulty: "intermediate",
      question: "A node shows NotReady. Which is the most useful first step on that node?",
      options: [
        { id: "A", text: "Check the kubelet service status and its logs", rationale: "Correct. A NotReady node is very often a kubelet that is stopped or failing." },
        { id: "B", text: "Delete all pods in the cluster", rationale: "Destructive and does not address the node." },
        { id: "C", text: "Recreate the control plane", rationale: "Far too drastic before diagnosing." },
        { id: "D", text: "Scale every deployment to zero", rationale: "Does not fix the node." },
      ],
      answer: "A", explanation: "Use systemctl status kubelet and journalctl -u kubelet to find why the node is not reporting.", reference: REF,
    },
    {
      id: "cka-02", domain: "d1", objective: "Troubleshoot application failures", difficulty: "foundation",
      question: "A pod is in CrashLoopBackOff. Which command shows why the previous container instance failed?",
      options: [
        { id: "A", text: "kubectl logs <pod> --previous", rationale: "Correct. It shows the logs of the last terminated container." },
        { id: "B", text: "kubectl get nodes", rationale: "Shows nodes, not the container's output." },
        { id: "C", text: "kubectl top pod", rationale: "Shows resource use, not the error." },
        { id: "D", text: "kubectl cluster-info", rationale: "Shows control plane endpoints." },
      ],
      answer: "A", explanation: "Combine logs --previous with kubectl describe pod to see exit codes and events.", reference: REF,
    },
    {
      id: "cka-03", domain: "d1", objective: "Troubleshoot services and networking", difficulty: "advanced",
      question: "A Service exists, but requests to it time out. kubectl get endpoints shows no endpoints. What is the most likely cause?",
      options: [
        { id: "A", text: "The Service selector does not match the pod labels", rationale: "Correct. Without matching labels, no pods become endpoints." },
        { id: "B", text: "The cluster has too many namespaces", rationale: "Not related." },
        { id: "C", text: "The node has too much memory", rationale: "Not related." },
        { id: "D", text: "kubectl is outdated", rationale: "The client version does not affect endpoints." },
      ],
      answer: "A", explanation: "Compare the Service's selector with the labels on the pods it should target.", reference: REF,
    },
    {
      id: "cka-04", domain: "d2", objective: "Manage cluster lifecycle", difficulty: "intermediate",
      question: "Before upgrading a kubeadm cluster's control plane, what should you protect first?",
      options: [
        { id: "A", text: "An etcd snapshot backup", rationale: "Correct. etcd holds the cluster state; a backup allows recovery." },
        { id: "B", text: "The kubectl history file", rationale: "Not cluster state." },
        { id: "C", text: "The container images on worker nodes only", rationale: "Images can be pulled again." },
        { id: "D", text: "Nothing, upgrades cannot fail", rationale: "Upgrades can fail." },
      ],
      answer: "A", explanation: "Back up etcd with etcdctl snapshot save before risky control plane changes.", reference: REF,
    },
    {
      id: "cka-05", domain: "d2", objective: "Manage role-based access control", difficulty: "intermediate",
      question: "A user must read pods in one namespace only. What should you create?",
      options: [
        { id: "A", text: "A Role with get, list and watch on pods, and a RoleBinding in that namespace", rationale: "Correct. Role and RoleBinding are namespace-scoped." },
        { id: "B", text: "A ClusterRoleBinding to cluster-admin", rationale: "Far more access than needed." },
        { id: "C", text: "A new namespace for the user", rationale: "Does not grant access." },
        { id: "D", text: "A NetworkPolicy", rationale: "Controls traffic, not API access." },
      ],
      answer: "A", explanation: "Least privilege: a namespaced Role and RoleBinding.", reference: REF,
    },
    {
      id: "cka-06", domain: "d2", objective: "Prepare infrastructure and install clusters", difficulty: "foundation",
      question: "Which tool does the CKA curriculum use to bootstrap a cluster and join nodes?",
      options: [
        { id: "A", text: "kubeadm", rationale: "Correct. kubeadm init and kubeadm join bootstrap and extend clusters." },
        { id: "B", text: "kubectl apply", rationale: "Applies resources to an existing cluster." },
        { id: "C", text: "helm install", rationale: "Installs applications, not the cluster." },
        { id: "D", text: "docker compose", rationale: "Not a Kubernetes installer." },
      ],
      answer: "A", explanation: "Practise a full kubeadm install and a node join before the exam.", reference: REF,
    },
    {
      id: "cka-07", domain: "d3", objective: "Define and enforce network policies", difficulty: "intermediate",
      question: "Pods in namespace db should accept traffic only from pods labelled app=api. What do you use?",
      options: [
        { id: "A", text: "A NetworkPolicy in db that selects the db pods and allows ingress from pods with app=api", rationale: "Correct. NetworkPolicies restrict pod traffic by selectors." },
        { id: "B", text: "A Service of type LoadBalancer", rationale: "Exposes traffic, does not restrict it." },
        { id: "C", text: "A ResourceQuota", rationale: "Limits resources, not traffic." },
        { id: "D", text: "A ConfigMap", rationale: "Stores configuration." },
      ],
      answer: "A", explanation: "Policies take effect only with a CNI plugin that enforces them.", reference: REF,
    },
    {
      id: "cka-08", domain: "d3", objective: "Use the right Service type", difficulty: "foundation",
      question: "Which Service type exposes an application only inside the cluster?",
      options: [
        { id: "A", text: "ClusterIP", rationale: "Correct. It is the default and reachable only from within the cluster." },
        { id: "B", text: "NodePort", rationale: "Exposes a port on every node." },
        { id: "C", text: "LoadBalancer", rationale: "Requests an external load balancer." },
        { id: "D", text: "ExternalName", rationale: "Maps to an external DNS name." },
      ],
      answer: "A", explanation: "Pick the Service type by who must reach the application.", reference: REF,
    },
    {
      id: "cka-09", domain: "d4", objective: "Perform rolling updates and rollbacks", difficulty: "intermediate",
      question: "A new image version breaks a Deployment. How do you return to the previous version fastest?",
      options: [
        { id: "A", text: "kubectl rollout undo deployment/<name>", rationale: "Correct. It rolls back to the previous ReplicaSet." },
        { id: "B", text: "Delete the Deployment and recreate it by hand", rationale: "Slower and error-prone." },
        { id: "C", text: "Restart the node", rationale: "Does not change the image." },
        { id: "D", text: "Scale the Deployment to zero and wait", rationale: "Stops the app instead of fixing it." },
      ],
      answer: "A", explanation: "kubectl rollout history shows the revisions you can return to.", reference: REF,
    },
    {
      id: "cka-10", domain: "d4", objective: "Configure workload scheduling", difficulty: "advanced",
      question: "Only pods that tolerate a dedicated=gpu:NoSchedule taint should run on GPU nodes. What else is needed so that GPU pods actually land there?",
      options: [
        { id: "A", text: "Node affinity or a nodeSelector on the GPU pods, because a toleration only allows, it does not attract", rationale: "Correct. Taints repel; affinity attracts." },
        { id: "B", text: "Nothing, the toleration forces placement", rationale: "Tolerations do not force scheduling." },
        { id: "C", text: "A PodDisruptionBudget", rationale: "Controls voluntary disruptions." },
        { id: "D", text: "A LimitRange", rationale: "Sets resource defaults." },
      ],
      answer: "A", explanation: "Combine taints and tolerations with affinity for dedicated nodes.", reference: REF,
    },
    {
      id: "cka-11", domain: "d5", objective: "Implement storage classes and dynamic provisioning", difficulty: "intermediate",
      question: "A PersistentVolumeClaim stays Pending in a cluster with a working storage provisioner. What should you check first?",
      options: [
        { id: "A", text: "Whether the claim's storageClassName, access mode and size can be satisfied", rationale: "Correct. A mismatch keeps the claim unbound." },
        { id: "B", text: "Whether the pod has enough CPU", rationale: "CPU does not bind storage." },
        { id: "C", text: "Whether the namespace has a NetworkPolicy", rationale: "Not related to binding." },
        { id: "D", text: "Whether kubectl is logged in as admin", rationale: "Not related." },
      ],
      answer: "A", explanation: "kubectl describe pvc shows the events explaining why binding fails.", reference: REF,
    },
    {
      id: "cka-12", domain: "d5", objective: "Understand volume types and access modes", difficulty: "advanced",
      question: "Several pods on different nodes must write to the same volume. Which access mode is required?",
      options: [
        { id: "A", text: "ReadWriteMany", rationale: "Correct. It allows read-write mounting by many nodes." },
        { id: "B", text: "ReadWriteOnce", rationale: "Read-write by a single node." },
        { id: "C", text: "ReadOnlyMany", rationale: "Read-only." },
        { id: "D", text: "ReadWriteOncePod", rationale: "Limited to a single pod." },
      ],
      answer: "A", explanation: "The storage backend must support the access mode you request.", reference: REF,
    },
  ],
};
