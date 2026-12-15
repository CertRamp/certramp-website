/**
 * Content registry — exam guides and free practice-question sets.
 *
 * To add content for a certification:
 *   1. Make sure the certification has verified `exam` data in src/config/certifications.ts
 *      (a guide or question set is rejected at build time without it).
 *   2. Create src/content/guides/<slug>.ts and/or src/content/practice-questions/<slug>.ts.
 *   3. Register the export below.
 * Pages, sitemap entries, internal links and structured data follow automatically.
 */
import type { ExamGuide, PracticeQuestionSet } from "@/config/types";
import { ai200Guide } from "./guides/ai-200";
import { ai200Questions } from "./practice-questions/ai-200";
import { dp600Guide } from "./guides/dp-600";
import { dp600Questions } from "./practice-questions/dp-600";
import { ab620Guide } from "./guides/ab-620";
import { ab620Questions } from "./practice-questions/ab-620";
import { awsMlaC02Guide } from "./guides/aws-mla-c02";
import { awsMlaC02Questions } from "./practice-questions/aws-mla-c02";
import { cfeGuide } from "./guides/cfe";
import { cfeQuestions } from "./practice-questions/cfe";
import { giacGaipsGuide } from "./guides/giac-gaips";
import { giacGaipsQuestions } from "./practice-questions/giac-gaips";
import { ccna200301Guide } from "./guides/ccna-200-301";
import { ccna200301Questions } from "./practice-questions/ccna-200-301";
import { sc900Guide } from "./guides/sc-900";
import { sc900Questions } from "./practice-questions/sc-900";
import { sc500Guide } from "./guides/sc-500";
import { sc500Questions } from "./practice-questions/sc-500";
import { isc2CisspGuide } from "./guides/isc2-cissp";
import { isc2CisspQuestions } from "./practice-questions/isc2-cissp";
import { cisaGuide } from "./guides/cisa";
import { cisaQuestions } from "./practice-questions/cisa";
import { awsSapC03Guide } from "./guides/aws-sap-c03";
import { awsSapC03Questions } from "./practice-questions/aws-sap-c03";
import { togafOgea101Guide } from "./guides/togaf-10-foundation-ogea-101";
import { togafOgea101Questions } from "./practice-questions/togaf-10-foundation-ogea-101";
import { comptiaCysaPlusCs0004Guide } from "./guides/comptia-cysa-plus-cs0-004";
import { comptiaCysaPlusCs0004Questions } from "./practice-questions/comptia-cysa-plus-cs0-004";
import { awsAipC01Guide } from "./guides/aws-aip-c01";
import { awsAipC01Questions } from "./practice-questions/aws-aip-c01";
import { ab650Guide } from "./guides/ab-650";
import { ab650Questions } from "./practice-questions/ab-650";
import { sc401Guide } from "./guides/sc-401";
import { sc401Questions } from "./practice-questions/sc-401";
import { dp700Guide } from "./guides/dp-700";
import { dp700Questions } from "./practice-questions/dp-700";
import { cobit7FoundationGuide } from "./guides/cobit-7-foundation";
import { cobit7FoundationQuestions } from "./practice-questions/cobit-7-foundation";
import { salesforceAi201Guide } from "./guides/salesforce-ai-201";
import { salesforceAi201Questions } from "./practice-questions/salesforce-ai-201";
import { awsSaaC03Guide } from "./guides/aws-saa-c03";
import { awsSaaC03Questions } from "./practice-questions/aws-saa-c03";
import { pmpGuide } from "./guides/pmp";
import { pmpQuestions } from "./practice-questions/pmp";
import { az305Guide } from "./guides/az-305";
import { az305Questions } from "./practice-questions/az-305";
import { sc100Guide } from "./guides/sc-100";
import { sc100Questions } from "./practice-questions/sc-100";
import { cismGuide } from "./guides/cism";
import { cismQuestions } from "./practice-questions/cism";
import { isc2CcGuide } from "./guides/isc2-cc";
import { isc2CcQuestions } from "./practice-questions/isc2-cc";
import { awsClfC02Guide } from "./guides/aws-clf-c02";
import { awsClfC02Questions } from "./practice-questions/aws-clf-c02";
import { awsAifC01Guide } from "./guides/aws-aif-c01";
import { awsAifC01Questions } from "./practice-questions/aws-aif-c01";
import { istqbCtfl4Guide } from "./guides/istqb-ctfl-4";
import { istqbCtfl4Questions } from "./practice-questions/istqb-ctfl-4";
import { istqbCtAiGuide } from "./guides/istqb-ct-ai";
import { istqbCtAiQuestions } from "./practice-questions/istqb-ct-ai";
import { isaqbCpsaFGuide } from "./guides/isaqb-cpsa-f";
import { isaqbCpsaFQuestions } from "./practice-questions/isaqb-cpsa-f";
import { prince27FoundationGuide } from "./guides/prince2-7-foundation";
import { prince27FoundationQuestions } from "./practice-questions/prince2-7-foundation";
import { comptiaAPlusCore1Guide } from "./guides/comptia-a-plus-core-1-220-1201";
import { comptiaAPlusCore1Questions } from "./practice-questions/comptia-a-plus-core-1-220-1201";
import { comptiaAPlusCore2Guide } from "./guides/comptia-a-plus-core-2-220-1202";
import { comptiaAPlusCore2Questions } from "./practice-questions/comptia-a-plus-core-2-220-1202";
import { comptiaNetworkPlusGuide } from "./guides/comptia-network-plus-n10-009";
import { comptiaNetworkPlusQuestions } from "./practice-questions/comptia-network-plus-n10-009";
import { ab900Guide } from "./guides/ab-900";
import { ab900Questions } from "./practice-questions/ab-900";
import { ab730Guide } from "./guides/ab-730";
import { ab730Questions } from "./practice-questions/ab-730";
import { iso14001LeadAuditorGuide } from "./guides/iso-14001-lead-auditor";
import { iso14001LeadAuditorQuestions } from "./practice-questions/iso-14001-lead-auditor";
import { iso13485LeadAuditorGuide } from "./guides/iso-13485-lead-auditor";
import { iso13485LeadAuditorQuestions } from "./practice-questions/iso-13485-lead-auditor";
import { gcpPmleGuide } from "./guides/google-cloud-professional-machine-learning-engineer";
import { gcpPmleQuestions } from "./practice-questions/google-cloud-professional-machine-learning-engineer";
import { ccarPGuide } from "./guides/claude-certified-architect-ccar-p";
import { ccarPQuestions } from "./practice-questions/claude-certified-architect-ccar-p";
import { gcpDevopsGuide } from "./guides/google-cloud-professional-cloud-devops-engineer";
import { gcpDevopsQuestions } from "./practice-questions/google-cloud-professional-cloud-devops-engineer";
import { ab410Guide } from "./guides/ab-410";
import { ab410Questions } from "./practice-questions/ab-410";
import { iso9001LeadAuditorGuide } from "./guides/iso-9001-lead-auditor";
import { iso9001LeadAuditorQuestions } from "./practice-questions/iso-9001-lead-auditor";
import { pmiCpmaiGuide } from "./guides/pmi-cpmai";
import { pmiCpmaiQuestions } from "./practice-questions/pmi-cpmai";
import { salesforceDataCon101Guide } from "./guides/salesforce-data-con-101";
import { salesforceDataCon101Questions } from "./practice-questions/salesforce-data-con-101";
import { salesforcePlatArch202Guide } from "./guides/salesforce-plat-arch-202";
import { salesforcePlatArch202Questions } from "./practice-questions/salesforce-plat-arch-202";
import { aiGovernanceV5Guide } from "./guides/ai-governance-v5";
import { aiGovernanceV5Questions } from "./practice-questions/ai-governance-v5";
import { ckaGuide } from "./guides/cka";
import { ckaQuestions } from "./practice-questions/cka";
import { cksGuide } from "./guides/cks";
import { cksQuestions } from "./practice-questions/cks";
import { awsDeaC01Guide } from "./guides/aws-dea-c01";
import { awsDeaC01Questions } from "./practice-questions/aws-dea-c01";
import { ccarFGuide } from "./guides/claude-certified-architect-ccar-f";
import { ccarFQuestions } from "./practice-questions/claude-certified-architect-ccar-f";
import { gcpPcseGuide } from "./guides/google-cloud-professional-cloud-security-engineer";
import { gcpPcseQuestions } from "./practice-questions/google-cloud-professional-cloud-security-engineer";
import { snowproCoreGuide } from "./guides/snowpro-core-cof-c03";
import { snowproCoreQuestions } from "./practice-questions/snowpro-core-cof-c03";
import { az140Guide } from "./guides/az-140";
import { az140Questions } from "./practice-questions/az-140";
import { databricksDeProGuide } from "./guides/databricks-data-engineer-professional";
import { databricksDeProQuestions } from "./practice-questions/databricks-data-engineer-professional";
import { terraformPro002Guide } from "./guides/terraform-professional-002";
import { terraformPro002Questions } from "./practice-questions/terraform-professional-002";
import { cloudPlusCv0004Guide } from "./guides/comptia-cloud-plus-cv0-004";
import { cloudPlusCv0004Questions } from "./practice-questions/comptia-cloud-plus-cv0-004";
import { paloAltoNgfwEngineerGuide } from "./guides/palo-alto-ngfw-engineer";
import { paloAltoNgfwEngineerQuestions } from "./practice-questions/palo-alto-ngfw-engineer";
import { pl300Guide } from "./guides/pl-300";
import { pl300Questions } from "./practice-questions/pl-300";
import { cdpseGuide } from "./guides/isaca-cdpse";
import { cdpseQuestions } from "./practice-questions/isaca-cdpse";
import { phrGuide } from "./guides/hrci-phr";
import { phrQuestions } from "./practice-questions/hrci-phr";
import { iso22301LeadImplementerGuide } from "./guides/iso-22301-lead-implementer";
import { iso22301LeadImplementerQuestions } from "./practice-questions/iso-22301-lead-implementer";
import { ai300Guide } from "./guides/ai-300";
import { ai300Questions } from "./practice-questions/ai-300";
import { dp750Guide } from "./guides/dp-750";
import { dp750Questions } from "./practice-questions/dp-750";
import { dp800Guide } from "./guides/dp-800";
import { dp800Questions } from "./practice-questions/dp-800";
import { az802Guide } from "./guides/az-802";
import { az802Questions } from "./practice-questions/az-802";
import { ab731Guide } from "./guides/ab-731";
import { ab731Questions } from "./practice-questions/ab-731";
import { ab400Guide } from "./guides/ab-400";
import { ab400Questions } from "./practice-questions/ab-400";
import { paloAltoNetsecAnalystGuide } from "./guides/palo-alto-netsec-analyst";
import { paloAltoNetsecAnalystQuestions } from "./practice-questions/palo-alto-netsec-analyst";
import { paloAltoNetsecProGuide } from "./guides/palo-alto-netsec-pro";
import { paloAltoNetsecProQuestions } from "./practice-questions/palo-alto-netsec-pro";
import { istqbCtalTmGuide } from "./guides/istqb-ctal-tm";
import { istqbCtalTmQuestions } from "./practice-questions/istqb-ctal-tm";
import { mo200Guide } from "./guides/mo-200";
import { mo200Questions } from "./practice-questions/mo-200";
import { iso27001LeadImplementerGuide } from "./guides/iso-27001-lead-implementer";
import { iso27001LeadImplementerQuestions } from "./practice-questions/iso-27001-lead-implementer";
import { comptiaSecurityPlus801Guide } from "./guides/comptia-security-plus-sy0-801";
import { comptiaSecurityPlus801Questions } from "./practice-questions/comptia-security-plus-sy0-801";
import { criscGuide } from "./guides/crisc";
import { criscQuestions } from "./practice-questions/crisc";
import { awsDvaC03Guide } from "./guides/aws-dva-c03";
import { awsDvaC03Questions } from "./practice-questions/aws-dva-c03";
import { awsSoaC03Guide } from "./guides/aws-soa-c03";
import { awsSoaC03Questions } from "./practice-questions/aws-soa-c03";
import { awsDopC02Guide } from "./guides/aws-dop-c02";
import { awsDopC02Questions } from "./practice-questions/aws-dop-c02";
import { awsScsC03Guide } from "./guides/aws-scs-c03";
import { awsScsC03Questions } from "./practice-questions/aws-scs-c03";
import { gcpCloudArchitectGuide } from "./guides/google-cloud-professional-cloud-architect";
import { gcpCloudArchitectQuestions } from "./practice-questions/google-cloud-professional-cloud-architect";
import { ckadGuide } from "./guides/ckad";
import { ckadQuestions } from "./practice-questions/ckad";
import { terraformAssociate004Guide } from "./guides/terraform-associate-004";
import { terraformAssociate004Questions } from "./practice-questions/terraform-associate-004";
import { pmiAcpGuide } from "./guides/pmi-acp";
import { pmiAcpQuestions } from "./practice-questions/pmi-acp";
import { pmiRmpGuide } from "./guides/pmi-rmp";
import { pmiRmpQuestions } from "./practice-questions/pmi-rmp";
import { dp300Guide } from "./guides/dp-300";
import { dp300Questions } from "./practice-questions/dp-300";
import { az700Guide } from "./guides/az-700";
import { az700Questions } from "./practice-questions/az-700";
import { servicenowCsaGuide } from "./guides/servicenow-csa";
import { servicenowCsaQuestions } from "./practice-questions/servicenow-csa";
import { capmGuide } from "./guides/capm";
import { capmQuestions } from "./practice-questions/capm";
import { istqbCtalTaGuide } from "./guides/istqb-ctal-ta";
import { istqbCtalTaQuestions } from "./practice-questions/istqb-ctal-ta";
import { istqbCtGenaiGuide } from "./guides/istqb-ct-genai";
import { istqbCtGenaiQuestions } from "./practice-questions/istqb-ct-genai";
import { isacaAaismGuide } from "./guides/isaca-aaism";
import { isacaAaismQuestions } from "./practice-questions/isaca-aaism";
import { iappAigpGuide } from "./guides/iapp-aigp";
import { iappAigpQuestions } from "./practice-questions/iapp-aigp";
import { iappCipmGuide } from "./guides/iapp-cipm";
import { iappCipmQuestions } from "./practice-questions/iapp-cipm";
import { comptiaSecurityPlusSy0701Guide } from "./guides/comptia-security-plus-sy0-701";
import { comptiaSecurityPlusSy0701Questions } from "./practice-questions/comptia-security-plus-sy0-701";
import { az900Guide } from "./guides/az-900";
import { az900Questions } from "./practice-questions/az-900";
import { sc300Guide } from "./guides/sc-300";
import { sc300Questions } from "./practice-questions/sc-300";
import { ab100Guide } from "./guides/ab-100";
import { ab100Questions } from "./practice-questions/ab-100";
import { googleCloudAgenticArchitectGuide } from "./guides/google-cloud-agentic-architect";
import { googleCloudAgenticArchitectQuestions } from "./practice-questions/google-cloud-agentic-architect";
import { ai103Guide } from "./guides/ai-103";
import { irebCpreGuide } from "./guides/ireb-cpre-foundation-level";
import { ccspGuide } from "./guides/isc2-ccsp";
import { md102Guide } from "./guides/md-102";
import { pl900Guide } from "./guides/pl-900";
import { sc200Guide } from "./guides/sc-200";
import { ai103Questions } from "./practice-questions/ai-103";
import { irebCpreQuestions } from "./practice-questions/ireb-cpre-foundation-level";
import { ccspQuestions } from "./practice-questions/isc2-ccsp";
import { md102Questions } from "./practice-questions/md-102";
import { pl900Questions } from "./practice-questions/pl-900";
import { sc200Questions } from "./practice-questions/sc-200";
import { ipmaLevelDGuide } from "./guides/ipma-level-d";
import { ipmaLevelDQuestions } from "./practice-questions/ipma-level-d";
import { awsAibC01Guide } from "./guides/aws-aib-c01";
import { awsAibC01Questions } from "./practice-questions/aws-aib-c01";
import { ciaPart1Guide } from "./guides/cia-part-1";
import { ciaPart1Questions } from "./practice-questions/cia-part-1";
import { ciaPart2Guide } from "./guides/cia-part-2";
import { ciaPart2Questions } from "./practice-questions/cia-part-2";
import { ciaPart3Guide } from "./guides/cia-part-3";
import { ciaPart3Questions } from "./practice-questions/cia-part-3";
import { iappCippEGuide } from "./guides/iapp-cipp-e";
import { iappCippEQuestions } from "./practice-questions/iapp-cipp-e";
import { ai901Guide } from "./guides/ai-901";
import { ai901Questions } from "./practice-questions/ai-901";
import { az104Guide } from "./guides/az-104";
import { az104Questions } from "./practice-questions/az-104";
import { nvidiaNcaGenlGuide } from "./guides/nvidia-nca-genl";
import { nvidiaNcaGenlQuestions } from "./practice-questions/nvidia-nca-genl";
import { claudeCertifiedDeveloperCcdvFGuide } from "./guides/claude-certified-developer-ccdv-f";
import { claudeCertifiedDeveloperCcdvFQuestions } from "./practice-questions/claude-certified-developer-ccdv-f";
import { claudeCertifiedAssociateCcaoFGuide } from "./guides/claude-certified-associate-ccao-f";
import { claudeCertifiedAssociateCcaoFQuestions } from "./practice-questions/claude-certified-associate-ccao-f";
import { nvidiaNcaAiioGuide } from "./guides/nvidia-nca-aiio";
import { nvidiaNcaAiioQuestions } from "./practice-questions/nvidia-nca-aiio";
import { githubCopilotGh300Guide } from "./guides/github-copilot-gh-300";
import { githubCopilotGh300Questions } from "./practice-questions/github-copilot-gh-300";
import { isacaAairGuide } from "./guides/isaca-aair";
import { isacaAairQuestions } from "./practice-questions/isaca-aair";
import { comptiaSecaiPlusCy0001Guide } from "./guides/comptia-secai-plus-cy0-001";
import { comptiaSecaiPlusCy0001Questions } from "./practice-questions/comptia-secai-plus-cy0-001";
import { isoIec42001FoundationGuide } from "./guides/iso-iec-42001-foundation";
import { isoIec42001FoundationQuestions } from "./practice-questions/iso-iec-42001-foundation";
import { databricksGenerativeAiEngineerAssociateGuide } from "./guides/databricks-generative-ai-engineer-associate";
import { databricksGenerativeAiEngineerAssociateQuestions } from "./practice-questions/databricks-generative-ai-engineer-associate";

export const guides: ExamGuide[] = [
  ai200Guide,
  dp600Guide,
  ab620Guide,
  awsMlaC02Guide,
  cfeGuide,
  giacGaipsGuide,
  ccna200301Guide,
  sc900Guide,
  sc500Guide,
  capmGuide,
  istqbCtalTaGuide,
  istqbCtGenaiGuide,
  isacaAaismGuide,
  iappAigpGuide,
  iappCipmGuide,
  comptiaSecurityPlusSy0701Guide,
  az900Guide,
  sc300Guide,
  ab100Guide,
  googleCloudAgenticArchitectGuide,
  ccspGuide,
  sc200Guide,
  irebCpreGuide,
  pl900Guide,
  md102Guide,
  ai103Guide,
  ipmaLevelDGuide,
  awsAibC01Guide,
  ciaPart1Guide,
  ciaPart2Guide,
  ciaPart3Guide,
  iappCippEGuide,
  ai901Guide,
  az104Guide,
  nvidiaNcaGenlGuide,
  claudeCertifiedDeveloperCcdvFGuide,
  claudeCertifiedAssociateCcaoFGuide,
  nvidiaNcaAiioGuide,
  githubCopilotGh300Guide,
  isacaAairGuide,
  comptiaSecaiPlusCy0001Guide,
  isoIec42001FoundationGuide,
  databricksGenerativeAiEngineerAssociateGuide,
  isc2CisspGuide,
  cisaGuide,
  awsSapC03Guide,
  togafOgea101Guide,
  comptiaCysaPlusCs0004Guide,
  awsAipC01Guide,
  ab650Guide,
  sc401Guide,
  dp700Guide,
  cobit7FoundationGuide,
  salesforceAi201Guide,
  awsSaaC03Guide,
  pmpGuide,
  az305Guide,
  sc100Guide,
  cismGuide,
  isc2CcGuide,
  awsClfC02Guide,
  awsAifC01Guide,
  istqbCtfl4Guide,
  istqbCtAiGuide,
  isaqbCpsaFGuide,
  prince27FoundationGuide,
  comptiaAPlusCore1Guide,
  comptiaAPlusCore2Guide,
  comptiaNetworkPlusGuide,
  ab900Guide,
  ab730Guide,
  iso27001LeadImplementerGuide,
  istqbCtalTmGuide,
  mo200Guide,
  paloAltoNetsecAnalystGuide,
  paloAltoNetsecProGuide,
  az802Guide,
  ab731Guide,
  ab400Guide,
  ai300Guide,
  dp750Guide,
  dp800Guide,
  phrGuide,
  iso22301LeadImplementerGuide,
  cdpseGuide,
  pl300Guide,
  terraformPro002Guide,
  cloudPlusCv0004Guide,
  paloAltoNgfwEngineerGuide,
  gcpPcseGuide,
  snowproCoreGuide,
  az140Guide,
  databricksDeProGuide,
  ckaGuide,
  cksGuide,
  awsDeaC01Guide,
  ccarFGuide,
  aiGovernanceV5Guide,
  salesforceDataCon101Guide,
  salesforcePlatArch202Guide,
  pmiCpmaiGuide,
  iso14001LeadAuditorGuide,
  iso13485LeadAuditorGuide,
  gcpPmleGuide,
  ccarPGuide,
  gcpDevopsGuide,
  ab410Guide,
  iso9001LeadAuditorGuide,
  comptiaSecurityPlus801Guide,
  criscGuide,
  awsDvaC03Guide,
  awsSoaC03Guide,
  awsDopC02Guide,
  awsScsC03Guide,
  gcpCloudArchitectGuide,
  ckadGuide,
  terraformAssociate004Guide,
  pmiAcpGuide,
  pmiRmpGuide,
  dp300Guide,
  az700Guide,
  servicenowCsaGuide,
];

export const questionSets: PracticeQuestionSet[] = [
  ai200Questions,
  dp600Questions,
  ab620Questions,
  awsMlaC02Questions,
  cfeQuestions,
  giacGaipsQuestions,
  ccna200301Questions,
  sc900Questions,
  sc500Questions,
  capmQuestions,
  istqbCtalTaQuestions,
  istqbCtGenaiQuestions,
  isacaAaismQuestions,
  iappAigpQuestions,
  iappCipmQuestions,
  comptiaSecurityPlusSy0701Questions,
  az900Questions,
  sc300Questions,
  ab100Questions,
  googleCloudAgenticArchitectQuestions,
  ccspQuestions,
  sc200Questions,
  irebCpreQuestions,
  pl900Questions,
  md102Questions,
  ai103Questions,
  ipmaLevelDQuestions,
  awsAibC01Questions,
  ciaPart1Questions,
  ciaPart2Questions,
  ciaPart3Questions,
  iappCippEQuestions,
  ai901Questions,
  az104Questions,
  nvidiaNcaGenlQuestions,
  claudeCertifiedDeveloperCcdvFQuestions,
  claudeCertifiedAssociateCcaoFQuestions,
  nvidiaNcaAiioQuestions,
  githubCopilotGh300Questions,
  isacaAairQuestions,
  comptiaSecaiPlusCy0001Questions,
  isoIec42001FoundationQuestions,
  databricksGenerativeAiEngineerAssociateQuestions,
  isc2CisspQuestions,
  cisaQuestions,
  awsSapC03Questions,
  togafOgea101Questions,
  comptiaCysaPlusCs0004Questions,
  awsAipC01Questions,
  ab650Questions,
  sc401Questions,
  dp700Questions,
  cobit7FoundationQuestions,
  salesforceAi201Questions,
  awsSaaC03Questions,
  pmpQuestions,
  az305Questions,
  sc100Questions,
  cismQuestions,
  isc2CcQuestions,
  awsClfC02Questions,
  awsAifC01Questions,
  istqbCtfl4Questions,
  istqbCtAiQuestions,
  isaqbCpsaFQuestions,
  prince27FoundationQuestions,
  comptiaAPlusCore1Questions,
  comptiaAPlusCore2Questions,
  comptiaNetworkPlusQuestions,
  ab900Questions,
  ab730Questions,
  iso27001LeadImplementerQuestions,
  istqbCtalTmQuestions,
  mo200Questions,
  paloAltoNetsecAnalystQuestions,
  paloAltoNetsecProQuestions,
  az802Questions,
  ab731Questions,
  ab400Questions,
  ai300Questions,
  dp750Questions,
  dp800Questions,
  phrQuestions,
  iso22301LeadImplementerQuestions,
  cdpseQuestions,
  pl300Questions,
  terraformPro002Questions,
  cloudPlusCv0004Questions,
  paloAltoNgfwEngineerQuestions,
  gcpPcseQuestions,
  snowproCoreQuestions,
  az140Questions,
  databricksDeProQuestions,
  ckaQuestions,
  cksQuestions,
  awsDeaC01Questions,
  ccarFQuestions,
  aiGovernanceV5Questions,
  salesforceDataCon101Questions,
  salesforcePlatArch202Questions,
  pmiCpmaiQuestions,
  iso14001LeadAuditorQuestions,
  iso13485LeadAuditorQuestions,
  gcpPmleQuestions,
  ccarPQuestions,
  gcpDevopsQuestions,
  ab410Questions,
  iso9001LeadAuditorQuestions,
  comptiaSecurityPlus801Questions,
  criscQuestions,
  awsDvaC03Questions,
  awsSoaC03Questions,
  awsDopC02Questions,
  awsScsC03Questions,
  gcpCloudArchitectQuestions,
  ckadQuestions,
  terraformAssociate004Questions,
  pmiAcpQuestions,
  pmiRmpQuestions,
  dp300Questions,
  az700Questions,
  servicenowCsaQuestions,
];
