/**
 * Client-side ATS keyword matcher.
 * Extracts the meaningful terms from a job description and checks
 * which of them already appear in the resume text. No network,
 * no dependencies — pure string work.
 */

const STOPWORDS = new Set(
  `a an the and or but if then else when while of to in on at by for with from as is are was were be been being
  this that these those it its our your their his her we you they i he she them us who whom which what where why how
  will would can could should may might must do does did done have has had not no yes so than too very just also more
  most some any all each every both few other such only own same into over under again further once about above below
  between through during before after up down out off s t don now new role roles job jobs work working works position
  positions candidate candidates ideal strong excellent good great ability abilities skill skills knowledge
  understanding experience experiences year years plus using use used etc via per across within without well team teams
  company companies business organizations organisation organization looking join help support ensure including include
  includes required requirement requirements responsibilities responsibility preferred nice must-have you'll we're we'll
  you're what who'll they're based able like related field fields degree bachelor bachelors master masters bc bs ms phd
  equivalent least one two three four five six seven eight nine ten day days time full part remote hybrid office
  benefits salary equal opportunity employer diversity inclusive apply application applications applicants
  demonstrated proven track record successful highly familiarity proficiency verbal written english fluent e.g i.e
  and/or as well as such as if you are your you will we are about how what when where who why will would can may
  should must our their its it's we've we'll we're you've you'll seeking someone ideal candidate join our team help
  us build grow drive deliver create develop manage lead provide maintain improve implement end-to-end high-quality`
    .split(/\s+/)
    .filter(Boolean)
);

/**
 * Common hard skills and tools. Single tokens are space-separated;
 * multi-word skills are listed one per line so phrases stay intact.
 */
const KNOWN_SKILLS = new Set([
  ...`react reactjs vue angular svelte next.js nuxt node node.js express typescript javascript python java kotlin
  swift objective-c golang go rust ruby php c# c++ sql nosql postgresql postgres mysql mongodb redis elasticsearch
  graphql rest soap grpc aws azure gcp cloud docker kubernetes terraform ansible jenkins github gitlab git ci/cd
  linux bash shell figma sketch photoshop illustrator indesign lightroom ui ux html css sass scss less tailwind
  bootstrap material webpack vite rollup jest vitest cypress playwright selenium testing qa agile scrum kanban jira
  confluence trello asana excel powerpoint word outlook tableau looker metabase salesforce hubspot zoho sap
  netsuite seo sem ga4 copywriting crm erp nlp llm tensorflow pytorch pandas numpy spark airflow dbt etl elt kafka
  rabbitmq microservices api apis saas b2b b2c e-commerce fintech accounting bookkeeping quickbooks xero payroll
  recruitment onboarding negotiation budgeting forecasting strategy operations logistics inventory procurement
  accessibility wcag prototyping wireframing usability branding typography illustration animation photography
  mentoring coaching training teaching curriculum tutoring nursing phlebotomy emr ehr epic cerner compliance gdpr
  soc2 iso hipaa security observability grafana prometheus datadog splunk servicenow vmware networking tcp/ip dns
  firewall vpn itil helpdesk troubleshooting python3 matlab simulink autocad solidworks revit bim gis arcgis qgis
  spss stata sas alteryx sharepoint dynamics photoshop canva notion slack zoom teams communication leadership
  html/css`.split(/\s+/),
  "design systems",
  "design system",
  "user research",
  "user experience",
  "usability testing",
  "project management",
  "product management",
  "program management",
  "stakeholder management",
  "data analysis",
  "data science",
  "data engineering",
  "data visualization",
  "machine learning",
  "deep learning",
  "prompt engineering",
  "customer service",
  "public speaking",
  "motion design",
  "video editing",
  "active directory",
  "windows server",
  "technical support",
  "email marketing",
  "social media",
  "google analytics",
  "content marketing",
  "power bi",
  "power automate",
  "microsoft 365",
  "office 365",
  "google workspace",
  "google cloud",
  "supply chain",
  "quality assurance",
  "penetration testing",
  "github actions",
  "product design",
  "graphic design",
].filter(Boolean));

const WORD_RE = /[A-Za-z0-9][A-Za-z0-9+#./-]*[A-Za-z0-9+#]|[A-Za-z0-9]/g;

function tokenize(text) {
  const tokens = [];
  WORD_RE.lastIndex = 0;
  let match;
  while ((match = WORD_RE.exec(text))) {
    const raw = match[0];
    if (!raw) continue;
    tokens.push({ raw, lower: raw.toLowerCase().replace(/’/g, "'") });
  }
  return tokens;
}

const isStop = (token) =>
  STOPWORDS.has(token.lower) || /^\d+$/.test(token.lower) || token.lower.length < 2;

const isAllLower = (s) => s === s.toLowerCase();

/**
 * Returns up to `limit` key terms from a job description:
 * repeated single words, repeated phrases (2–3 words) and known skills.
 * Each item: { term (display form), key (normalised) }.
 */
export function extractKeywords(text, limit = 18) {
  const tokens = tokenize(String(text || "").slice(0, 20000));
  if (tokens.length === 0) return [];

  const counts = new Map();
  const maxN = 3;

  for (let i = 0; i < tokens.length; i += 1) {
    if (isStop(tokens[i])) continue;
    for (let n = 1; n <= maxN && i + n <= tokens.length; n += 1) {
      const slice = tokens.slice(i, i + n);
      if (slice.some(isStop)) break;
      const key = slice.map((t) => t.lower).join(" ");
      const surface = slice.map((t) => t.raw).join(" ");
      const rec = counts.get(key) || { key, count: 0, words: n, surface };
      rec.count += 1;
      if (isAllLower(rec.surface) && !isAllLower(surface)) rec.surface = surface;
      counts.set(key, rec);
    }
  }

  const candidates = [];
  for (const rec of counts.values()) {
    const known = KNOWN_SKILLS.has(rec.key);
    if (rec.count < 2 && !known) continue;
    candidates.push({
      ...rec,
      known,
      score: rec.count * (1 + 0.45 * (rec.words - 1)) + (known ? 0.4 : 0),
    });
  }

  candidates.sort(
    (a, b) => b.score - a.score || b.words - a.words || b.count - a.count
  );

  const picked = [];
  for (const c of candidates) {
    if (picked.length >= limit) break;
    const covered = picked.some(
      (p) => p.words > c.words && p.key.includes(c.key) && p.count >= c.count
    );
    if (covered) continue;
    // Skip a phrase whose every word is already listed on its own.
    if (
      c.words > 1 &&
      c.key
        .split(" ")
        .every((word) => picked.some((p) => p.words === 1 && p.key === word))
    ) {
      continue;
    }
    picked.push(c);
  }

  return picked.map((p) => ({ term: p.surface, key: p.key }));
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Checks each keyword against the resume text (case-insensitive,
 * tolerant to hyphen/space variants and simple plurals).
 * Returns [{ term, found }].
 */
export function matchKeywords(resumeText, keywords) {
  const hay = String(resumeText || "")
    .toLowerCase()
    .replace(/[’]/g, "'");

  return keywords.map(({ term, key }) => {
    const words = key.split(" ");
    const wordPattern = (word, isLastWord) => {
      const segments = word.split("/");
      return segments
        .map((segment, index) => {
          const isLast = isLastWord && index === segments.length - 1;
          const escaped = escapeRe(segment);
          if (!isLast) return escaped;
          if (segment.length > 3 && segment.endsWith("s") && !segment.endsWith("ss")) {
            return `${escapeRe(segment.slice(0, -1))}s?`;
          }
          return `${escaped}(?:s|es)?`;
        })
        .join("[\\s\\-/]+");
    };
    const body = words
      .map((word, index) => wordPattern(word, index === words.length - 1))
      .join("[\\s\\-/]+");
    let found = false;
    try {
      const re = new RegExp(`(?:^|[^a-z0-9+#])${body}(?![a-z0-9])`, "i");
      found = re.test(hay);
    } catch {
      found = hay.includes(key);
    }
    return { term, found };
  });
}
