/** Questions on /frequently-asked-questions/. Answers are HTML; the FAQ schema uses the same text. */
export type Faq = { question: string; answer: string };

const call = '<strong>Call 844-ALL-VETS (<a href="tel:+18442558387">844-255-8387</a>)</strong> today to see if you qualify for compensation.';
const link = (url: string) => `<a href="${url}">${url}</a>`;

export const faqs: Faq[] = [
  {
    question: 'Who Is Eligible For Compensation?',
    answer: '<p>Anyone (veterans and family members) who lived, worked or was otherwise exposed to the water at Camp Lejeune for at least 30 days between August 1, 1953 and December 31, 1987. The wells that were mainly affected were in Tarawa Terrace and Hadnot Point. Holcomb Boulevard was also supplied at times with contaminated water from Hadnot Point. The deadline to file a new claim under the Camp Lejeune Justice Act was August 10, 2024. VA benefits are separate.</p>',
  },
  {
    question: 'Do I need a lawyer?',
    answer: `<h3>A. VA Disability Cases</h3>
<p>You probably don’t need a lawyer if you just intend to file a VA claim for disability benefits. Go to the VA website for more information on disability claims: ${link('https://www.va.gov/disability/eligibility/hazardous-materials-exposure/camp-lejeune-water-contamination/')} Family members can ask the VA to reimburse health care costs for covered conditions: fill out Form 10-10068 ${link('https://www.va.gov/VA_Form_10-10068.pdf')} and mail it to the VA:</p>
<p><strong>Department of Veterans Affairs</strong> Financial Services Center PO Box 149200 Austin, TX 78714-9200</p>
<p>Some veterans are very frustrated with this process. Many have filed for disability for years and been denied. However, things have changed. The PACT Act, signed into law on August 10, 2022, has expanded coverage for illnesses and even provided presumptions for coverage if you have some illnesses. You can review a copy of the PACT Act here: ${link('https://www.congress.gov/117/plaws/publ168/PLAW-117publ168.htm')} So, you should try again to get benefits.</p>
<h3>B. Camp Lejeune Justice Act</h3>
<p>You probably will need a lawyer if you intend to file a lawsuit. The Camp Lejeune Justice Act allows servicemen and families to actually file lawsuits against the federal government for damages. Frankly, this is much more difficult to do, and I am still researching this issue. The Act was signed into law on August 10, 2022, and gave people two years to file a claim. That deadline was August 10, 2024, and the Navy is no longer accepting new claims. If you filed a claim by then, it must first be reviewed by the federal agency. If the claim is denied, you will only have 180 days from that denial to file suit. All lawsuits must be filed in the Eastern District of North Carolina. You will need to have all of your medical records, military records, travel records to show you were there during the relevant time periods and any information regarding VA benefits that you have received. This is not a class action. The lawsuits are coordinated in that one court under a master docket, with a leadership group of attorneys to generally represent common interests of all plaintiffs. I also believe that you will need an attorney to represent you individually.</p>`,
  },
  {
    question: 'Who Was Impacted by The Toxic Water?',
    answer: '<p>People residing or working in the barracks, day cares, on-post living quarters (family housing). All areas being serviced by the water distribution systems at Tarawa Terrace and Hadnot Point could have potential exposure.</p>',
  },
  {
    question: 'What Health Problems are Linked to Camp Lejeune',
    answer: `<p>According to the VA, the following health conditions are linked to Camp Lejeune and MCAS toxic water contamination. ${call}</p>
<ul>
<li>Aplastic anemia</li><li>Bladder cancer</li><li>Breast cancer</li><li>Esophageal cancer</li><li>Female infertility</li><li>Hepatic steatosis</li><li>Kidney cancer</li><li>Leukemia</li><li>Liver cancer</li><li>Lung cancer</li><li>Miscarriage</li><li>Multiple myeloma</li><li>Myelodysplastic syndromes</li><li>Neurobehavioral effects</li><li>Non-Hodgkin’s lymphoma</li><li>Parkinson’s disease</li><li>Renal toxicity</li><li>Scleroderma</li>
</ul>`,
  },
  {
    question: 'How Much Money Am I Entitled To?',
    answer: `<p>Camp Lejeune water lawsuits are coordinated in one federal court, the U.S. District Court for the Eastern District of North Carolina. In this kind of litigation, each plaintiff’s compensation is based on the specific injuries and damages sustained by each plaintiff. This allows for a more efficient processing of large numbers of cases against a large entity like the federal government. Each case is linked to one source of exposure such as Camp Lejeune’s water contamination. There is no set amount of compensation for cases decided in court. ${call}</p>`,
  },
  {
    question: 'Who Can File A Claim for This Lawsuit?',
    answer: `<p>If you lived on Camp Lejeune or worked there for at least 30 days between August 1, 1953 and December 31, 1987 and were exposed to contaminated water sources at work, home, or school, you may have been eligible for a Camp Lejeune water claim. The deadline to file a new claim was August 10, 2024. ${call}</p>`,
  },
  {
    question: 'What is The Camp Lejeune Justice Act of 2022?',
    answer: `<p><a href="https://www.congress.gov/117/plaws/publ168/PLAW-117publ168.htm">The Camp Lejeune Justice Act of 2022</a> is section 804 of the PACT Act, which was signed into law on August 10, 2022. It removed barriers to justice for Camp Lejeune water pollution victims and allowed them to seek legal compensation. Before that, a North Carolina law that bars claims filed more than ten years after the event had been used to dismiss their cases. Under the Act, Veterans, their families, and loved ones who were exposed to the water can bring their case at the U.S. District Court for the Eastern District of North Carolina, if they filed a claim by the August 10, 2024 deadline. ${call}</p>`,
  },
];
