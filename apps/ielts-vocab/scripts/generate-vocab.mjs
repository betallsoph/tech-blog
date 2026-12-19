/**
 * Generates src/data/bundledVocab.ts — 15 items × 10 topics, ≥3 contexts each.
 */
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const TOPIC_ITEMS = {
  education: [
    ['curriculum', 'revise the curriculum', 'Schools must ___ to meet new literacy standards.', 'revise the curriculum'],
    ['literacy', 'digital literacy skills', 'Universities now emphasise ___ in every faculty.', 'digital literacy skills'],
    ['pedagogy', 'learner-centred pedagogy', 'Teacher training programmes promote ___.', 'learner-centred pedagogy'],
    ['enrolment', 'enrolment rates', 'Rural ___ remain below the national average.', 'enrolment rates'],
    ['assessment', 'formative assessment', '___ gives students feedback before final exams.', 'formative assessment'],
    ['tuition', 'tuition fees', 'Rising ___ discourage low-income applicants.', 'tuition fees'],
    ['scholarship', 'merit-based scholarship', 'She secured a ___ to study abroad.', 'merit-based scholarship'],
    ['literature', 'review the literature', 'Researchers must ___ before designing a study.', 'review the literature'],
    ['dissertation', 'submit a dissertation', 'Postgraduates ___ by the end of term.', 'submit a dissertation'],
    ['plagiarism', 'plagiarism policy', 'Institutions enforce a strict ___.', 'plagiarism policy'],
    ['extracurricular', 'extracurricular activities', '___ build teamwork beyond the classroom.', 'extracurricular activities'],
    ['compulsory', 'compulsory education', 'The state guarantees ___ until age sixteen.', 'compulsory education'],
    ['vocational', 'vocational training', '___ prepares students for skilled trades.', 'vocational training'],
    ['mentor', 'academic mentor', 'Each first-year student is assigned an ___.', 'academic mentor'],
    ['semester', 'intensive semester', 'An ___ compresses two courses into eight weeks.', 'intensive semester'],
  ],
  environment: [
    ['biodiversity', 'loss of biodiversity', 'Habitat destruction accelerates ___.', 'loss of biodiversity'],
    ['emissions', 'carbon emissions', 'Firms must cut ___ to meet climate targets.', 'carbon emissions'],
    ['renewable', 'renewable energy sources', 'Investors favour ___ over coal plants.', 'renewable energy sources'],
    ['deforestation', 'tackle deforestation', 'Policies that ___ also protect watersheds.', 'tackle deforestation'],
    ['ecosystem', 'fragile ecosystem', 'Tourism can disturb a ___ on small islands.', 'fragile ecosystem'],
    ['sustainable', 'sustainable agriculture', '___ reduces soil erosion and water use.', 'sustainable agriculture'],
    ['pollution', 'air pollution levels', 'Cities monitor ___ with roadside sensors.', 'air pollution levels'],
    ['conservation', 'wildlife conservation', 'NGOs fund ___ programmes in the rainforest.', 'wildlife conservation'],
    ['drought', 'prolonged drought', 'A ___ crippled crop yields across the region.', 'prolonged drought'],
    ['recycle', 'recycle plastic waste', 'Households are urged to ___ properly.', 'recycle plastic waste'],
    ['habitat', 'natural habitat', 'Roads fragment the ___ of large mammals.', 'natural habitat'],
    ['greenhouse', 'greenhouse gases', 'Methane is among the most potent ___.', 'greenhouse gases'],
    ['erosion', 'soil erosion', 'Tree planting limits ___ on steep slopes.', 'soil erosion'],
    ['extinction', 'mass extinction', 'Scientists warn of a sixth ___.', 'mass extinction'],
    ['mitigation', 'climate mitigation', '___ measures include carbon pricing.', 'climate mitigation'],
  ],
  technology: [
    ['algorithm', 'machine-learning algorithm', 'The ___ flags suspicious transactions.', 'machine-learning algorithm'],
    ['cybersecurity', 'cybersecurity breaches', 'Firms face fines after major ___.', 'cybersecurity breaches'],
    ['automation', 'workplace automation', '___ displaces some routine clerical jobs.', 'workplace automation'],
    ['innovation', 'disruptive innovation', 'Start-ups often drive ___.', 'disruptive innovation'],
    ['bandwidth', 'limited bandwidth', 'Rural schools suffer from ___.', 'limited bandwidth'],
    ['database', 'centralised database', 'Patient records sit in a secure ___.', 'centralised database'],
    ['encryption', 'end-to-end encryption', 'Messaging apps now offer ___.', 'end-to-end encryption'],
    ['prototype', 'working prototype', 'Engineers demoed a ___ at the conference.', 'working prototype'],
    ['artificial', 'artificial intelligence', '___ raises ethical questions in hiring.', 'artificial intelligence'],
    ['surveillance', 'mass surveillance', 'Critics oppose ___ via facial recognition.', 'mass surveillance'],
    ['interface', 'user-friendly interface', 'A clean ___ improves adoption rates.', 'user-friendly interface'],
    ['malware', 'malware detection', 'Antivirus tools provide real-time ___.', 'malware detection'],
    ['cloud', 'cloud computing', 'Agencies migrate services to ___.', 'cloud computing'],
    ['obsolete', 'obsolete hardware', 'Museums struggle with ___ in exhibits.', 'obsolete hardware'],
    ['connectivity', 'internet connectivity', 'Remote clinics need reliable ___.', 'internet connectivity'],
  ],
  health: [
    ['epidemic', 'contain an epidemic', 'Authorities acted fast to ___.', 'contain an epidemic'],
    ['vaccination', 'vaccination campaign', 'A nationwide ___ cut infection rates.', 'vaccination campaign'],
    ['chronic', 'chronic disease', '___ management reduces hospital admissions.', 'chronic disease'],
    ['diagnosis', 'early diagnosis', '___ improves survival for many cancers.', 'early diagnosis'],
    ['obesity', 'childhood obesity', 'Public health targets rising ___.', 'childhood obesity'],
    ['nutrition', 'balanced nutrition', 'Guidelines stress ___ for toddlers.', 'balanced nutrition'],
    ['mental', 'mental health services', 'Waiting lists for ___ are too long.', 'mental health services'],
    ['immunity', 'herd immunity', 'High coverage helps reach ___.', 'herd immunity'],
    ['sedentary', 'sedentary lifestyle', 'A ___ links to cardiovascular risk.', 'sedentary lifestyle'],
    ['antibiotic', 'antibiotic resistance', 'Overprescribing fuels ___.', 'antibiotic resistance'],
    ['rehabilitation', 'stroke rehabilitation', '___ centres offer physiotherapy.', 'stroke rehabilitation'],
    ['symptom', 'mild symptoms', 'Patients with ___ may still spread illness.', 'mild symptoms'],
    ['preventive', 'preventive care', '___ is cheaper than emergency treatment.', 'preventive care'],
    ['wellbeing', 'overall wellbeing', 'Workplace programmes support employee ___.', 'overall wellbeing'],
    ['outbreak', 'localised outbreak', 'Officials traced a ___ to a food supplier.', 'localised outbreak'],
  ],
  society: [
    ['inequality', 'income inequality', 'Tax reform aims to reduce ___.', 'income inequality'],
    ['demographics', 'changing demographics', '___ reshape demand for housing.', 'changing demographics'],
    ['migration', 'labour migration', '___ fills gaps in elder care.', 'labour migration'],
    ['stigma', 'social stigma', 'Campaigns fight ___ around mental illness.', 'social stigma'],
    ['volunteer', 'volunteer networks', '___ delivered meals during the lockdown.', 'volunteer networks'],
    ['cohesion', 'social cohesion', 'Sport clubs can strengthen ___.', 'social cohesion'],
    ['discrimination', 'racial discrimination', 'Laws prohibit ___ in employment.', 'racial discrimination'],
    ['aging', 'aging population', 'An ___ strains pension systems.', 'aging population'],
    ['urbanisation', 'rapid urbanisation', '___ outpaces infrastructure planning.', 'rapid urbanisation'],
    ['poverty', 'extreme poverty', 'Microfinance targets families in ___.', 'extreme poverty'],
    ['literacy', 'community literacy', 'Libraries run ___ programmes for adults.', 'community literacy'],
    ['activism', 'youth activism', '___ pushed councils to declare climate emergencies.', 'youth activism'],
    ['inclusion', 'social inclusion', 'Design for ___ benefits wheelchair users.', 'social inclusion'],
    ['norm', 'cultural norm', 'Each society defines its own ___.', 'cultural norm'],
    ['trust', 'public trust', 'Scandals erode ___ in institutions.', 'public trust'],
  ],
  government: [
    ['legislation', 'pass legislation', 'Parliament may ___ on data privacy.', 'pass legislation'],
    ['bureaucracy', 'reduce bureaucracy', 'Digital forms aim to ___.', 'reduce bureaucracy'],
    ['sovereignty', 'national sovereignty', 'Treaties can limit perceived ___.', 'national sovereignty'],
    ['transparency', 'government transparency', 'Open budgets improve ___.', 'government transparency'],
    ['referendum', 'hold a referendum', 'The state will ___ on constitutional reform.', 'hold a referendum'],
    ['subsidy', 'agricultural subsidy', 'Farmers rely on an ___ during droughts.', 'agricultural subsidy'],
    ['sanction', 'economic sanctions', '___ target exports of dual-use goods.', 'economic sanctions'],
    ['corruption', 'tackle corruption', 'Independent agencies ___ in procurement.', 'tackle corruption'],
    ['diplomacy', 'quiet diplomacy', '___ resolved the border dispute.', 'quiet diplomacy'],
    ['welfare', 'welfare provision', 'Debates focus on the scope of ___.', 'welfare provision'],
    ['regulation', 'strict regulation', '___ of finance followed the crisis.', 'strict regulation'],
    ['infrastructure', 'public infrastructure', 'Bond issues fund ___ upgrades.', 'public infrastructure'],
    ['ballot', 'secret ballot', 'Voters cast a ___ without intimidation.', 'secret ballot'],
    ['coalition', 'ruling coalition', 'A fragile ___ governs with a slim majority.', 'ruling coalition'],
    ['audit', 'independent audit', 'An ___ found misallocated relief funds.', 'independent audit'],
  ],
  work_economy: [
    ['unemployment', 'youth unemployment', 'Apprenticeships address rising ___.', 'youth unemployment'],
    ['inflation', 'core inflation', 'Central banks track ___ when setting rates.', 'core inflation'],
    ['productivity', 'labour productivity', 'Training can lift ___ in services.', 'labour productivity'],
    ['recession', 'deep recession', 'A ___ forced firms to shed staff.', 'deep recession'],
    ['startup', 'tech startup', 'The city incubates every ___ with tax breaks.', 'tech startup'],
    ['outsourcing', 'offshore outsourcing', '___ cuts costs but raises oversight issues.', 'offshore outsourcing'],
    ['pension', 'state pension', 'Reforms raised the age for the ___.', 'state pension'],
    ['entrepreneur', 'serial entrepreneur', 'A ___ launched three firms in a decade.', 'serial entrepreneur'],
    ['trade', 'free-trade agreement', 'The ___ lowered tariffs on steel.', 'free-trade agreement'],
    ['wage', 'minimum wage', 'Unions campaigned to raise the ___.', 'minimum wage'],
    ['gig', 'gig economy', 'Drivers in the ___ lack formal benefits.', 'gig economy'],
    ['merger', 'corporate merger', 'Regulators blocked the ___ on competition grounds.', 'corporate merger'],
    ['stimulus', 'fiscal stimulus', 'A ___ boosted construction spending.', 'fiscal stimulus'],
    ['resilience', 'economic resilience', 'Diversification builds ___ against shocks.', 'economic resilience'],
    ['commodity', 'commodity prices', 'Volatile ___ hurt oil-importing nations.', 'commodity prices'],
  ],
  media: [
    ['censorship', 'government censorship', '___ blocks critical reporting online.', 'government censorship'],
    ['bias', 'confirmation bias', 'Algorithms may reinforce ___.', 'confirmation bias'],
    ['viral', 'viral content', '___ spreads faster than fact-checks.', 'viral content'],
    ['journalism', 'investigative journalism', '___ exposed procurement fraud.', 'investigative journalism'],
    ['subscription', 'paid subscription', 'Newspapers rely on a ___ model.', 'paid subscription'],
    ['misinformation', 'combat misinformation', 'Platforms hire teams to ___.', 'combat misinformation'],
    ['broadcast', 'live broadcast', 'The trial received a ___ nationwide.', 'live broadcast'],
    ['tabloid', 'tabloid press', 'The ___ sensationalised the celebrity case.', 'tabloid press'],
    ['documentary', 'award-winning documentary', 'An ___ shifted public debate on prisons.', 'award-winning documentary'],
    ['audience', 'target audience', 'Editors define the ___ for each programme.', 'target audience'],
    ['publicity', 'media publicity', 'The recall drew intense ___.', 'media publicity'],
    ['editorial', 'editorial independence', 'Owners must respect ___.', 'editorial independence'],
    ['footage', 'archival footage', 'The film uses ___ from the 1970s.', 'archival footage'],
    ['narrative', 'dominant narrative', 'Activists challenged the ___ on migration.', 'dominant narrative'],
    ['satire', 'political satire', '___ can critique leaders without direct attack.', 'political satire'],
  ],
  cities: [
    ['congestion', 'traffic congestion', 'Congestion charges ease ___.', 'traffic congestion'],
    ['sprawl', 'urban sprawl', 'Green belts limit ___.', 'urban sprawl'],
    ['pedestrian', 'pedestrian zone', 'The centre became a ___ on weekends.', 'pedestrian zone'],
    ['skyscraper', 'glass skyscraper', 'A ___ altered the historic skyline.', 'glass skyscraper'],
    ['gentrification', 'rapid gentrification', '___ priced out long-term residents.', 'rapid gentrification'],
    ['transit', 'mass transit', 'Expanded ___ cut car commutes.', 'mass transit'],
    ['zoning', 'zoning laws', '___ separate factories from housing.', 'zoning laws'],
    ['amenity', 'public amenity', 'Parks are a valued ___ for families.', 'public amenity'],
    ['informal', 'informal settlement', 'Millions live in an ___ without sewers.', 'informal settlement'],
    ['renovation', 'heritage renovation', 'Grants support ___ of old markets.', 'heritage renovation'],
    ['density', 'high population density', '___ demands efficient waste collection.', 'high population density'],
    ['walkability', 'improve walkability', 'Cities ___ by widening pavements.', 'improve walkability'],
    ['pollution', 'noise pollution', 'Night flights add to ___ near airports.', 'noise pollution'],
    ['metropolitan', 'metropolitan area', 'The ___ spans three neighbouring counties.', 'metropolitan area'],
    ['infrastructure', 'aging infrastructure', 'Burst pipes reveal ___ beneath the streets.', 'aging infrastructure'],
  ],
  culture: [
    ['heritage', 'cultural heritage', 'UNESCO lists the site as world ___.', 'cultural heritage'],
    ['assimilation', 'cultural assimilation', 'Debate continues over ___ versus pluralism.', 'cultural assimilation'],
    ['tradition', 'oral tradition', 'Elders keep an ___ alive in remote villages.', 'oral tradition'],
    ['ritual', 'religious ritual', 'The ___ draws pilgrims each spring.', 'religious ritual'],
    ['diversity', 'cultural diversity', 'Immigration enriched the city’s ___.', 'cultural diversity'],
    ['censorship', 'artistic censorship', '___ removed controversial murals.', 'artistic censorship'],
    ['folklore', 'local folklore', 'Tour guides retell ___ about the river.', 'local folklore'],
    ['preservation', 'language preservation', 'Schools aid ___ of minority tongues.', 'language preservation'],
    ['exhibit', 'temporary exhibit', 'The museum hosts a ___ on silk weaving.', 'temporary exhibit'],
    ['patronage', 'arts patronage', 'Corporate ___ funds community theatre.', 'arts patronage'],
    ['authentic', 'authentic cuisine', 'Chefs stress ___ over fusion trends.', 'authentic cuisine'],
    ['festival', 'international festival', 'An ___ boosted regional tourism.', 'international festival'],
    ['identity', 'national identity', 'Sport victories shape ___.', 'national identity'],
    ['artifact', 'ancient artifact', 'The ___ was repatriated after decades abroad.', 'ancient artifact'],
    ['prejudice', 'cultural prejudice', 'Education aims to reduce ___.', 'cultural prejudice'],
  ],
};

const CONTEXT_TEMPLATES = [
  (chunk, lemma) => ({
    en: `In academic writing, scholars often discuss how ${chunk} affects policy outcomes.`,
    vi: `Trong văn viết học thuật, học giả thường bàn về việc ${lemma} ảnh hưởng đến kết quả chính sách.`,
  }),
  (chunk, lemma) => ({
    en: `Reports from the field show that ${chunk} is increasingly common in urban areas.`,
    vi: `Báo cáo thực địa cho thấy ${lemma} ngày càng phổ biến ở khu vực đô thị.`,
  }),
  (chunk) => ({
    en: `When preparing for IELTS Task 2, candidates should be able to use "${chunk}" accurately.`,
    vi: `Khi luyện IELTS Task 2, thí sinh nên dùng đúng cụm "${chunk}".`,
  }),
  (chunk, lemma) => ({
    en: `Debates in the media highlight whether ${chunk} delivers long-term benefits.`,
    vi: `Tranh luận trên truyền thông nêu bật liệu ${lemma} có lợi ích lâu dài hay không.`,
  }),
  (chunk) => ({
    en: `Lecturers recommend memorising "${chunk}" as a high-utility academic chunk.`,
    vi: `Giảng viên khuyên học thuộc cụm "${chunk}" vì tần suất dùng cao trong bài viết học thuật.`,
  }),
];

function buildItems() {
  const items = [];
  let idx = 0;
  for (const [topic, rows] of Object.entries(TOPIC_ITEMS)) {
    rows.forEach(([lemma, chunk, clozeEn, clozeAnswer], i) => {
      const id = `${topic}-${String(i + 1).padStart(2, '0')}`;
      const contexts = CONTEXT_TEMPLATES.slice(0, 3 + (idx % 3)).map((fn) =>
        fn(chunk, lemma),
      );
      items.push({
        id,
        topic,
        lemma,
        chunk,
        contexts,
        clozeEn,
        clozeAnswer,
      });
      idx++;
    });
  }
  return items;
}

const items = buildItems();
const out = `/* Auto-generated by scripts/generate-vocab.mjs — do not edit by hand */\nimport type { VocabItem } from '../types';\n\nexport const bundledVocab: VocabItem[] = ${JSON.stringify(items, null, 2)};\n\nexport const vocabById = Object.fromEntries(bundledVocab.map((v) => [v.id, v])) as Record<string, VocabItem>;\n`;

writeFileSync(join(__dirname, '../src/data/bundledVocab.ts'), out);
console.log(`Wrote ${items.length} items`);