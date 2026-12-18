// One or more visible excerpts from each of the learner's ten new recordings.
// Original fictional scenarios and explanations; no course text or media reproduced.
const collections=[
['02-20-42','Your Illinois license journey','Illinois license law'],
['02-21-51','What comes with the house?','Property ownership'],
['02-22-37','Who actually owns the property?','Property ownership'],
['02-23-12','Land, space and government power','Property ownership'],
['02-23-36','The offer and the deal','Contracts & transactions'],
['02-24-00','Payday and closing day','Contracts & transactions'],
['02-24-22','Fairness and competition','Fair housing & ethics'],
['02-24-47','Whose side are you on?','Agency & relationships'],
['02-25-10','How buyers pay for homes','Finance & valuation'],
['02-25-33','What is the house worth?','Finance & valuation']
];
const episodeRows=[
[0,'The 75-hour journey','A learner wants to earn an Illinois broker license. How much approved pre-license education is normally required?',['75 hours','15 hours total','60 hours total'],0,'Think of it as 60 plus 15: core topics plus applied principles. This app helps you learn, but does not award those hours.','curriculum'],
[0,'Not the same as a license','You finish every activity in this app. What does that get you?',['An immediate Illinois license','Official pre-license credit','Practice and personal knowledge'],2,'Your license requires the official process. This app is your personal learning companion.','curriculum'],
[1,'The chandelier argument','At a house showing, a buyer loves the hardwired dining-room chandelier. The seller wants to take it. What should you check?',['The contract and whether it is a fixture','The chandelier price alone','The age of the seller'],0,'A fixture is personal property that has become part of real property. Attachment and the parties’ agreement matter; clarify the item in writing.','curriculum'],
[1,'A dance studio mirror','Imagine your dance studio rents its space and installs special business equipment. What term might describe removable tenant business equipment?',['Easement','Trade fixture','Mortgage'],1,'A trade fixture is an item installed for a tenant’s business. The lease and law govern whether and when it can be removed.','curriculum'],
[1,'The apartment lease','A tenant rents an apartment from January 1 to December 31 under a fixed-term agreement. What is the basic estate type?',['Estate for years','Fee simple absolute','Life estate'],0,'An estate for years has a defined beginning and end, even if it lasts for only a few months.','curriculum'],
[2,'Condo versus co-op','You buy shares in a corporation that owns an apartment building and receive occupancy rights. What have you joined?',['A condominium','A cooperative','A timeshare'],1,'A co-op typically involves shares plus occupancy rights. A condominium typically involves ownership of a unit and a shared interest in common elements.','curriculum'],
[2,'The deed at closing','A seller signs a document conveying ownership of a home to a buyer. What is it called?',['A deed','A listing agreement','An appraisal'],0,'A deed conveys a real-property interest. Recording it helps put others on notice of that interest.','curriculum'],
[2,'The new road','A public road project needs part of a privately owned lot. What power is involved in a lawful taking for public use with just compensation?',['Police power','Eminent domain','Escheat'],1,'Eminent domain is the power to take private property for public use, subject to legal requirements including just compensation.','curriculum'],
[3,'A one-acre lot','You are comparing lots in Oswego. One lists 43,560 square feet. What size is that?',['One-half acre','One acre','Two acres'],1,'One acre equals 43,560 square feet. That number is useful in land calculations.','curriculum'],
[3,'Your future dance studio','You find a vacant building and want to operate a dance studio there. What should you check first regarding allowed uses?',['Zoning','The mortgage rate','The color of the roof'],0,'Zoning controls land uses. Check local requirements before assuming a building can be used for a particular business.','curriculum'],
[3,'Remember PETE','Which group names four commonly taught government powers over land?',['Price, equity, taxes, escrow','Police power, eminent domain, taxation, escheat','Permits, escrow, title, equity'],1,'Think PETE: P is police power; E is eminent domain; T is taxation; E is escheat.','curriculum'],
[4,'The inspection surprise','A buyer’s offer includes an inspection contingency. The inspection finds a serious issue. What controls the next step?',['The contingency terms and deadlines','The broker’s personal preference','Whatever the seller decides'],0,'A contingency creates a condition or contractual right. Its language and deadlines matter; it is not automatically a free exit.','curriculum'],
[4,'A contract replacement','All parties agree to replace an old contract obligation with a new one and release the old obligation. What is the concept?',['Assignment','Novation','Proration'],1,'Novation substitutes a new obligation with the required agreement. Assignment generally transfers rights and does not automatically release duties.','curriculum'],
[4,'Two promises','A buyer promises to pay; a seller promises to transfer the property. Which contract type fits?',['Bilateral','Unilateral','Void'],0,'Bilateral means each side exchanges promises. An option is a common example used to illustrate unilateral obligations.','curriculum'],
[5,'Commission math, not a standard rate','A fictional sale closes at $300,000 with an agreed 2% fee. What is the fee before any splits?',['$600','$6,000','$60,000'],1,'Multiply 300,000 by 0.02 to get 6,000. This is just a math example; commissions are negotiable.','curriculum'],
[5,'Sharing a yearly expense','A buyer and seller divide an annual property expense based on their respective ownership periods. What is the process called?',['Proration','Redlining','Leverage'],0,'Proration allocates an expense or income between the parties for the applicable time periods, following the contract and local practices.','curriculum'],
[6,'Show the homes','A buyer is interested in several neighborhoods. A broker excludes some purely because of the buyers’ race. What is this?',['Steering','Appraisal','Proration'],0,'Steering based on protected characteristics is discriminatory. Use the client’s legitimate property criteria and give them fair access to choices.','fair'],
[6,'The commission meeting','Competing brokerages agree that none will accept less than a shared commission rate. What is the concern?',['Normal competition','Price fixing','An appraisal adjustment'],1,'Competitors must make pricing decisions independently. A coordinated floor on commission rates raises antitrust concerns.','competition'],
[7,'Both sides call you','One Illinois licensee proposes representing both buyer and seller in the same deal. What must happen before acting as dual agent?',['Only the seller agrees','Both clients give informed written consent, and the arrangement is otherwise permitted','No consent if both use one brokerage'],1,'Illinois permits dual agency only with the required informed written consent; some situations prohibit it. Dual agency also limits what the agent can do for each side.','dual'],
[7,'A seller’s secret','Your represented seller privately tells you the lowest price they would accept. The buyer asks you for that figure. What is appropriate?',['Reveal the figure to close faster','Post it in the listing','Protect client confidentiality unless disclosure is authorized or legally required'],2,'A client’s confidential negotiating information is not yours to give away. Agency duties and applicable disclosure rules matter.','duties'],
[8,'The loan-to-value game','A house has a $300,000 relevant property value. A buyer borrows $240,000. What is the LTV?',['20%','80%','125%'],1,'Divide the loan by the property value: 240,000 / 300,000 = 80%.','curriculum'],
[8,'Pay now to reduce the rate','The lender quotes one discount point on a $200,000 loan. How much is that point?',['$200','$2,000','$20,000'],1,'One point is 1% of the loan balance. Discount points are an upfront cost linked to a lower interest rate.','points'],
[8,'The monthly payment','The letters PITI cover four common parts of a housing payment. What are they?',['Principal, interest, taxes, insurance','Price, income, title, inspection','Principal, insurance, title, interest'],0,'Principal reduces the balance, interest pays for borrowing, taxes go to taxing authorities, and insurance covers applicable risks.','curriculum'],
[9,'The comparable house','An appraiser compares a home to similar recently sold homes. Which approach is this?',['Income approach','Sales comparison approach','Cost approach'],1,'Sales comparison looks at relevant closed sales and adjusts comparables for meaningful differences.','curriculum'],
[9,'The outdated layout','A house has an awkward layout that lowers its appeal. Which type of depreciation is this?',['Physical deterioration','External obsolescence','Functional obsolescence'],2,'Functional obsolescence is a problem with the design or utility of a property. Physical deterioration is wear; external obsolescence comes from outside influences.','curriculum'],
[9,'The rental building','A small apartment building is valued based on its potential income. Which appraisal approach is most relevant?',['Income approach','Cost approach','Sales comparison only'],0,'The income approach relates expected income to value. Appraisers may also use other relevant methods.','curriculum']
];
SOURCES.fair='https://www.hud.gov/stat/fheo/rights-obligations';
SOURCES.competition='https://www.justice.gov/atr/case/us-v-kentucky-real-estate-commission';
SOURCES.points='https://www.consumerfinance.gov/ask-cfpb/how-should-i-use-lender-credits-and-points-also-called-discount-points-en-136/';
const episodes=episodeRows.map((r,i)=>({id:'s'+(i+1),collection:r[0],title:r[1],prompt:r[2],choices:r[3],correct:r[4],explain:r[5],source:r[6]}));
const extra=[
[0,'Applied principles','The 15-hour applied portion of the ordinary Illinois broker curriculum focuses on interactive application of real-life situations.',0,'curriculum'],
[1,'Freehold estate','A real-property ownership estate of uncertain duration; compare it with a leasehold.',1],
[1,'Fee simple absolute','The broadest ordinary private ownership estate, generally inheritable and without a specified ending date.',1],
[1,'Estate for years','A leasehold with a set beginning and ending date.',1],
[1,'Tenancy at will','A tenancy of indefinite duration based on consent, subject to applicable termination rules.',1],
[1,'Estate at sufferance','The situation when an occupant remains after a lawful tenancy ends without the owner’s consent.',1],
[1,'Cooperative','A structure in which residents commonly hold shares and occupancy rights rather than title to an individual unit.',2],
[1,'Condominium','Individual unit ownership plus a shared interest in common property.',2],
[1,'Voluntary alienation','Voluntary transfer of an ownership interest, such as by sale or gift.',2],
[1,'Involuntary alienation','Transfer of property rights without the owner’s voluntary agreement, through a legal process.',2],
[1,'Eminent domain','Government power to acquire private property for public use under legal requirements, including just compensation.',2],
[1,'Escheat','Property passes to the state under the conditions of applicable law when there is no legally eligible successor.',3],
[1,'Police power','Government authority to regulate for public health, safety and welfare, including land-use rules.',3],
[1,'Special assessment','A charge imposed to pay for a public improvement benefiting particular properties, subject to applicable law.',3],
[5,'Acre','43,560 square feet.',3],
[5,'Area of a rectangle','Length multiplied by width, with consistent units.',3],
[3,'Novation','Replacing an existing contractual obligation with a new one by agreement, releasing the original obligation as agreed.',4],
[3,'Specific performance','A legal remedy asking a court to require contractual performance rather than merely pay damages; availability depends on the case.',4],
[3,'Liquidated damages','An amount agreed in advance for certain breaches, enforceable only when legal requirements are met.',4],
[3,'Bilateral contract','An agreement formed by mutual promises.',4],
[3,'Proration','Allocation of expenses or income between parties based on a specified period.',5],
[3,'Debit at closing','An amount charged to a party in the settlement accounting.',5],
[3,'Credit at closing','An amount credited to a party in the settlement accounting.',5],
[6,'Blockbusting','Inducing property transactions for profit by exploiting fear of neighborhood demographic change involving protected characteristics.',6,'fair'],
[6,'Market allocation','Competitors agreeing to partition markets or customers instead of competing independently.',6,'competition'],
[2,'Designated agency','Representation by a designated licensee, as defined under Illinois law; two agents at the same brokerage do not automatically create dual agency.',7,'act'],
[4,'Loan underwriting','Evaluating a mortgage applicant and property collateral under a lender’s criteria.',8],
[4,'Conventional loan','A mortgage not insured or guaranteed by a federal government mortgage program.',8],
[4,'FHA loan','A mortgage insured by the Federal Housing Administration through an approved lender.',8],
[4,'Sales comparison approach','Estimating value using relevant sold comparables and adjustments for differences.',9],
[4,'Cost approach','Estimating value based on land value and current improvement costs less applicable depreciation.',9],
[4,'Income approach','Estimating value using the income a property is expected to produce.',9],
[4,'Physical deterioration','Loss of value caused by wear, damage or aging.',9]
];
for(const [topic,term,answer,collection,source='curriculum'] of extra)facts.push({id:facts.length+1,topic:topics[topic],term,answer,source,collection});
// Original math adventures inspired by the sampled Fearless Math recording.
collections.push(['02-14-23','Money made ridiculously simple','Real estate math']);
const mathRows=[
['Money already paid','A fictional buyer owes $100,000 before credits and has already deposited $2,000 toward the price. Ignoring other costs, how much is left to bring?',['$98,000','$102,000','$100,000'],0,'Subtract the deposit already paid: $100,000 minus $2,000 = $98,000. A deposit applied toward the purchase is a credit to the buyer.'],
['Splitting a commission','Two brokers agree to split a fictional $8,000 fee equally. What does each get before other expenses?',['$4,000','$8,000','$16,000'],0,'Half of $8,000 is $4,000. Fee amounts and splits are hypothetical and negotiable.'],
['Sharing annual taxes','For a made-up 360-day calculation, annual tax is $3,600. The seller owes 90 days. How much is the seller’s portion?',['$900','$360','$1,080'],0,'Divide by 360 days to get $10 per day. Multiply by 90 to get $900. Actual proration depends on the applicable contract and method.'],
['How much is borrowed?','A fictional property is worth $200,000. The loan is 75% of that amount. How much is borrowed?',['$150,000','$50,000','$250,000'],0,'Multiply $200,000 by 0.75 to get $150,000.'],
['Paying off the loan','A fictional seller owes $80,000 of principal and $400 of accrued interest, with no other payoff charges. What is the total?',['$80,400','$79,600','$80,000'],0,'Add the principal and interest. A real payoff statement may include other charges.'],
['What is left for the seller?','A hypothetical seller gets $250,000 for a home, pays $150,000 in loan payoff and $10,000 in other costs. What remains?',['$90,000','$100,000','$110,000'],0,'Subtract both outgoing amounts from the sale price: $250,000 − $150,000 − $10,000 = $90,000.'],
['Find the whole price','A fictional loan of $120,000 equals 80% of a sale price. What is the sale price?',['$150,000','$96,000','$120,000'],0,'Divide the part by its decimal percentage: $120,000 ÷ 0.80 = $150,000.'],
['Simple daily interest','For a classroom 360-day example, a $36,000 loan has 10% annual simple interest. What is one day of interest?',['$10','$100','$1'],0,'Annual interest is $36,000 × 0.10 = $3,600. Divide by 360 to get $10 per day. Actual loan terms and calculation methods may differ.']
];
for(const r of mathRows)episodes.push({id:'s'+(episodes.length+1),collection:10,title:r[0],prompt:r[1],choices:r[2],correct:r[3],explain:r[4],source:'curriculum'});
