/** Questions on /frequently-asked-questions/. Answers are HTML; the FAQ schema uses the same text. */
export type Faq = { question: string; answer: string };

const call = '<strong>Call 844-ALL-VETS (<a href="tel:+18442558387">844-255-8387</a>)</strong> today to see if you qualify for compensation.';
const link = (url: string) => `<a href="${url}">${url}</a>`;

export const faqs: Faq[] = [
  {
    question: 'Who Is Eligible For Compensation?',
    answer: '<p>Anyone (veterans and family members) who lived in certain areas of Camp Lejeune for at least 30 consecutive days. The main wells that were mainly affected were in Tarawa Terrace, Hadnot Point and Holcomb Boulevard. These are the confirmed areas of contamination.</p>',
  },
  {
    question: 'Do I need a lawyer?',
    answer: `<h3>A. VA Disability Cases</h3>
<p>You probably don’t need a lawyer if you just intend to file a VA claim for disability benefits. Go to the VA website for more information on disability claims: ${link('https://www.va.gov/disability/eligibility/hazardous-materials-exposure/camp-lejeune-water-contamination/')} You can fill out a Form 10:10068 ${link('https://www.va.gov/VA_Form_10-10068.pdf')} and mail it to the VA:</p>
<p><strong>Department of Veterans Affairs</strong> Financial Services Center PO Box 149200 Austin, TX 78714-9200</p>
<p>Some veterans are very frustrated with this process. Many have filed for disability for years and been denied. However, things have changed. The U.S. Congress just passed the PACT Act that has expanded coverage for illnesses and even provided presumptions for coverage if you have some illnesses. You can review a copy of the PACT Act here: ${link('https://www.congress.gov/bill/117th-congress/house-bill/3967/text')} So, you should try again to get benefits.</p>
<h3>B. Camp Lejeune Justice Act</h3>
<p>You probably will need a lawyer if you intend to file a lawsuit. The Camp Lejeune Justice Act will essentially allow servicemen and families to actually file lawsuits against the federal government for damages. Frankly, this is much more difficult to do, and I am still researching this issue. Once the Camp Lejeune Justice Act (hopefully) is signed by President Biden, you will have two years to file a claim. First, your claim will need to be reviewed by a federal agency in writing. If the review is denied, you will only have 180 days from that denial to file suit. All lawsuits must be filed in the Eastern District of North Carolina. You will need to have all of your medical records, military records, travel records to show you were there during the relevant time periods and any information regarding VA benefits that you have received. At this time, this will not be a class action but will be multi-district litigation. This normally means that there will be a steering meeting made up of attorneys to generally represent common interests of all plaintiffs. I also believe that you will need an attorney to represent you individually.</p>`,
  },
  {
    question: 'Who Was Impacted by The Toxic Water?',
    answer: '<p>People residing or working in the barracks, day cares, on-post living quarters (family housing). All areas being serviced by the water distribution systems at Tarawa Terrace and Hadnot Point could have potential exposure.</p>',
  },
  {
    question: 'What Health Problems are Linked to Camp Lejeune',
    answer: `<p>According to the VA, the following health conditions are linked to Camp Lejeune and MCAS toxic water contamination. ${call}</p>
<ul>
<li>Bladder cancer</li><li>Breast cancer</li><li>Esophageal cancer</li><li>Female infertility</li><li>Hepatic steatosis</li><li>Kidney cancer</li><li>Leukemia</li><li>Lung cancer</li><li>Miscarriage</li><li>Multiple myeloma</li><li>Myelodysplastic syndromes</li><li>Neurobehavioral effects</li><li>Non-Hodgkin’s lymphoma</li><li>Renal toxicity</li><li>Scleroderma</li>
</ul>`,
  },
  {
    question: 'How Much Money Am I Entitled To?',
    answer: `<p>Camp Lejeune water lawsuits are a nationwide lawsuit will likely be consolidated under MDL (Multi-District Litigation), under this kind of lawsuit the plaintiff receives a settlement that is based on the specific injuries and damages sustained by each plaintiff. This allows for a more efficient processing of large numbers of cases against a large entity like the federal government. Each case is linked to one source of exposure such as Camp Lejeune’s water contamination. At this point, there is no set amount of compensation. ${call}</p>`,
  },
  {
    question: 'Who Can File A Claim for This Lawsuit?',
    answer: `<p>If you lived on Camp Lejeune or worked there for more than 30 days and was exposed to contaminated water sources at work, home, or school, may be eligible for a Camp Lejeune water claim. ${call}</p>`,
  },
  {
    question: 'What is The Camp Lejeune Justice Act of 2022?',
    answer: `<p><a href="https://www.congress.gov/bill/117th-congress/house-bill/6482/text?r=49&amp;s=1">The Camp Lejeune Justice Act of 2022</a>, is legislation that was passed in March 2022 by the House of Representatives, is currently under review in the U.S. Senate (S. 3176). It would remove any barriers to justice for Camp Lejeune water pollution victims and allow potential victims to seek legal compensation. A North Carolina law stipulating that Camp Lejeune water contamination has been occurring for a long time prevents anyone from filing a claim for cancer. The Camp Lejeune Justice Bill will become law and Veterans, their families, and loved ones who were exposed to Camp Lejeune carcinogens, can file a claim at the U.S. District Court for the Eastern District of North Carolina. ${call}</p>`,
  },
];
