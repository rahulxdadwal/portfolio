const base = 'https://github.com/rahulxdadwal/';
const work = [
  [
    'MERIDIAN',
    'meridian',
    'Meridian lets you search saved tabs and PDFs by meaning and arrange related sources on a map.',
    'Get v1.1.0',
    'https://github.com/rahulxdadwal/meridian/releases/tag/v1.1.0',
  ],
  [
    'FinAgent 2.0',
    'finAgent-2.0',
    'AI agents compare opposing investment arguments using company filings, risk estimates and historical backtests.',
    'Demo',
    'https://rahulxdadwal.github.io/finAgent-2.0/',
    'Original project',
    base + 'agentic-Ai',
  ],
  [
    'SmartWaste360',
    'smartwaste360',
    'A city dashboard that identifies 28 waste categories and forecasts when bins need collection.',
    'Demo',
    'https://rahul-smartwaste360.vercel.app/',
  ],
  [
    'Turbofan life prediction',
    'turbofan-RUL-prediction',
    'Deep learning models estimate how many operating cycles an engine has left from NASA sensor data.',
    'Predictor',
    'https://rahulxdadwal.github.io/turbofan-RUL-prediction/?api=https://turbofan-rul-api.onrender.com#predictor',
  ],
  [
    'FlowState',
    'flowstate-ibm-bob',
    'A creative workspace that turns voice notes, photos and text into structured drafts.',
    'Demo',
    'https://flowstate-ibm-bob.vercel.app/',
  ],
  [
    'AI Software Compiler',
    'ai-software-compiler',
    'A compiler that translates plain-language product requirements into validated application configurations.',
    'Demo',
    'https://rahul-ai-software-compiler.vercel.app/',
  ],
  [
    'OpenEnv',
    'openEnv',
    'An evaluation environment that scores how AI agents prioritise support tickets, choose actions and communicate with customers.',
  ],
];
const link = (name, url) => '<a target="_blank" rel="noopener" href="' + url + '">' + name + '</a>';
const repos = [
  'agentic-Ai',
  'ai-software-compiler',
  'cognitive-computing',
  'customer_churn_prediction',
  'device-repair-management-system-',
  'DS-Lab-2P11',
  'DS_lab',
  'finAgent-2.0',
  'flowstate-ibm-bob',
  'flutter_assignments',
  'google-drive-mini-clone-',
  'hello',
  'image-processor-',
  'localrepo',
  'Machine-Learning-Algorithms-Materials',
  'MLSC_2',
  'my-env',
  'openEnv',
  'smartwaste360',
  'software-engineering-project',
  'turbofan-RUL-prediction',
  'meridian',
  'waste-classification',
];
const fs = require('fs');
work.push(
  [
    'Customer churn',
    'customer_churn_prediction',
    'Which telecom customers are likely to leave? The study compares two models on the same customer records.',
  ],
  [
    'Image Processor',
    'image-processor-',
    'A small batch editor for people who need to apply the same change to a folder of images.',
  ],
  [
    'Repair desk',
    'device-repair-management-system-',
    'A service booking system that keeps a device’s repair history, technician and payment record together.',
  ],
  [
    'FinAgent',
    'agentic-Ai',
    'The original FinAgent prototype explored how to make an investment decision less dependent on emotion.',
  ],
  [
    'Roommate matching',
    '',
    'A matching tool for students who want to compare daily routines before they share a room.',
  ],
  [
    'Phishing detection',
    '',
    'A text classifier with a small web interface for checking suspicious email content.',
  ],
  [
    'Mini Drive',
    'google-drive-mini-clone-',
    'A file storage prototype that brings user accounts and uploads together.',
  ],
);
const specs = [
  [
    'meridian',
    'On-device AI · v1.1.0',
    'AI',
    'Manifest V3 · ONNX · IndexedDB',
    'Tabs and PDFs|MiniLM vectors|Spatial map',
    'How does a cluster choose a new leader after a failure? In this sample workspace, the closest match is a note on network partitions. Open the result to read the original passage alongside the search results.',
    'Version 1.1.0 reads compressed PDFs with PDF.js and keeps page references. MiniLM runs locally in a browser worker, so saved material stays searchable offline. With four or more sources, UMAP arranges the cards around any positions the reader has pinned.',
  ],
  [
    'finagent-2',
    'Financial research',
    'AI',
    'LangGraph · FastAPI · Python',
    'SEC filings|Bull and bear cases|Backtest',
    'A recommendation is hard to evaluate without seeing the evidence behind it. The second version of our hackathon project makes each argument traceable to financial data.',
    'The system retrieves passages from annual filings, calculates risk and tests opposing arguments. A backtest lets the reader compare a strategy with historical outcomes. Render may take a minute to start.',
  ],
  [
    'smartwaste',
    'Computer vision',
    'Vision',
    'PyTorch · FastAPI · LSTM',
    'Waste images|Classification|Collection plan',
    'A resident wants to know which bin to use. A city operator needs to know where collection is overdue. Each dashboard focuses on one of those decisions.',
    'A DenseNet-201 and MaxViT classifier reached 83.11% accuracy across 28 categories. A GELAN-E detector reached 0.637 mAP at IoU 0.50. An LSTM forecasts bin fill levels from simulated monitoring data.',
  ],
  [
    'turbofan',
    'Predictive maintenance',
    'ML',
    'Python · TensorFlow · NASA C-MAPSS',
    'Sensor cycles|Sliding windows|Remaining life',
    'How many cycles can a turbofan engine run before it fails? The study uses NASA’s simulated run-to-failure histories to turn sensor sequences into estimates of remaining useful life.',
    'The comparison covers stacked LSTM, CNN-LSTM and convolutional architectures across four operating subsets. The best root mean squared errors were 12.56 cycles on FD001 and 12.51 on FD003.',
  ],
  [
    'flowstate',
    'Creative tools',
    'AI',
    'IBM watsonx · Groq · Llama',
    'Notes and photos|Multimodal input|Creative draft',
    'A voice memo captures an idea quickly, but a collaborator needs a draft they can respond to. FlowState accepts speech, a photo, text or a combination.',
    'Built for the IBM Bob AI Builders Challenge, the workspace uses Llama and IBM Granite to organise the inputs into a creative brief. The original inputs can come from different media.',
  ],
  [
    'compiler',
    'Developer tools',
    'Software',
    'Typed schemas · APIs · Validation',
    'Product brief|Schema checks|App configuration',
    'A prompt asking for a CRM with paid accounts leaves important decisions open. Who can read the customer table? Which routes need subscription checks?',
    'The compiler generates separate specifications for the interface, API, database, permissions and business rules. It checks references across layers and repairs inconsistencies before returning the configuration.',
  ],
  [
    'openenv',
    'Agent evaluation',
    'AI',
    'Python · FastAPI · Docker',
    'Support ticket|Action selection|Graded response',
    'A polite answer can still route a customer to the wrong team. The environment scores each decision from initial triage to the final reply.',
    'The three scenarios cover a locked account, a duplicate charge and a suspected account takeover. Deterministic graders give partial credit. The baseline scored 1.00, 0.925 and 0.887 across the three tasks.',
  ],
  [
    'churn',
    'Retention modelling',
    'ML',
    'LightGBM · TabNet · Python',
    'Telco records|Cross-validation|Churn estimate',
    'The data mixes account information and customer behaviour. Both models use the same feature preparation and missing-value handling.',
    'Cross-validation compares a tree-based model with a neural network for tabular data. An ensemble combines their predictions.',
  ],
  [
    'image-processor',
    'Batch processing',
    'Vision',
    'Streamlit · OpenCV · Pillow',
    'Image batch|Resize or grayscale|ZIP export',
    'Resizing many files one by one takes time. The Streamlit dashboard applies one operation to a batch of JPEG or PNG files.',
    'A side-by-side preview shows the original and transformed images. Users can download a single ZIP archive or choose email delivery.',
  ],
  [
    'repair',
    'Database systems',
    'Software',
    'MySQL · Flask · Python',
    'Service booking|Assignment|Payment log',
    'A repair changes hands several times. The database keeps the booking, technician, service status and payment connected as the job progresses.',
    'Stored procedures create bookings and assign technicians. Triggers record changes, while SQL views summarise outstanding work and technician workloads for the Flask dashboard.',
  ],
  [
    'finagent',
    'Innovation Award · 2025',
    'AI',
    'Python · Machine learning',
    'Risk preference|Market conditions|Decision support',
    'Jyotsna Sachdeva and I presented FinAgent as Team REAPERS at Ulster University’s 2025 Agentic AI Hackathon.',
    'The prototype combined market trends with a low, moderate or high risk preference. It earned the Innovation Award and became the starting point for FinAgent 2.0.',
  ],
  [
    'roommates',
    'Matching algorithms',
    'Software',
    'Node.js · JavaScript',
    'Preferences|Weighted overlap|Pair ranking',
    'People who keep different hours can still share a room comfortably if they agree on quiet time. The matching logic compares schedules, noise tolerance and lifestyle preferences.',
    'Weighted intersections give each pair a score that reflects several shared preferences.',
  ],
  [
    'phishing',
    'Email classification',
    'ML',
    'NLTK · Scikit-learn · Streamlit',
    'Email text|TF-IDF features|Classification',
    'The classifier looks for word patterns that distinguish suspicious messages from routine correspondence.',
    'NLTK prepares the text and TF-IDF assigns weights to terms. A logistic regression model predicts the class, and a Streamlit interface makes it possible to try an individual message.',
  ],
  [
    'drive',
    'File storage',
    'Software',
    'JavaScript · EJS · Firebase',
    'User account|File upload|File record',
    'The application follows a file from upload to its stored record in a signed-in account.',
    'The project separates account routes and file records. EJS renders the login, registration and home views, with Multer handling incoming files.',
  ],
];
const colors = [
  '#bbbdfb',
  '#c6d4cf',
  '#80d3bc',
  '#d6bfb7',
  '#a6a1e8',
  '#bac4d2',
  '#b0c2f4',
  '#e9c59c',
];
const imgs = [5, 1, 0, 2, 3, 4];
const notes = [
  [
    'The extension reads tabs, Markdown and PDFs locally.',
    'MiniLM runs in a browser worker so search can work on the device.',
    'Drag cards to rearrange the map. Pin a source to keep it in place when the map updates.',
  ],
  [
    'Annual filings supply facts and passages for citation.',
    'Two agents interpret the same evidence from opposing perspectives.',
    'Historical prices let you inspect how the strategy would have behaved.',
  ],
  [
    'A resident submits a photo for waste identification.',
    'The two image models classify 28 types of waste.',
    'Predicted fill levels help prioritise bin collection.',
  ],
  [
    'Each simulated engine produces a sequence of sensor readings.',
    'Overlapping time windows preserve changes across operating cycles.',
    'The model estimates cycles until failure. Lower RMSE means smaller prediction errors.',
  ],
  [
    'A creator can start with an image, speech or plain text.',
    'The system brings these different inputs into one context.',
    'The output gives collaborators a structured starting point.',
  ],
  [
    'A prompt describes screens, features and account types.',
    'Checks connect database fields, API contracts and access rules.',
    'The compiler returns a specification the application can execute.',
  ],
  [
    'A simulated request starts one of three test scenarios.',
    'The agent chooses an action and drafts a customer reply.',
    'A deterministic grader scores triage, actions and policy compliance.',
  ],
  [
    'The dataset describes telecom customers and their service history.',
    'Each model is trained and evaluated on different folds.',
    'The ensemble combines predictions from LightGBM and TabNet.',
  ],
  [
    'The uploader accepts JPEG and PNG images together.',
    'A preview shows how the selected operation affects each image.',
    'Processed files can be downloaded together or sent by email.',
  ],
  [
    'A booking connects the customer and device to the requested work.',
    'The technician view shows who is responsible for each job.',
    'Database triggers keep a history as payment states change.',
  ],
  [
    'The prototype starts with a low, moderate or high risk preference.',
    'Market trends supply context for the user’s preference.',
    'The prototype presents a suggestion for the user to consider.',
  ],
  [
    'Students describe sleep schedules and noise preferences.',
    'The matcher measures compatible answers across several dimensions.',
    'The combined score ranks potential matches.',
  ],
  [
    'A user submits the text of an email in Streamlit.',
    'Term weights turn words into a numeric vector.',
    'Logistic regression predicts a class from those weights.',
  ],
  [
    'Registration and login provide the entry point to the application.',
    'Multer handles the uploaded file.',
    'The file model represents stored items in the application.',
  ],
];
const projects = work.map(([name, repo, desc, ...more], i) => {
  const [slug, focus, group, stack, flow, problem, build] = specs[i];
  const links = repo ? [['GitHub', base + repo]] : [];
  for (let j = 0; j < more.length; j += 2) links.push(more.slice(j, j + 2));
  if (i === 0)
    links.push(
      ['Report source', base + repo + '/blob/master/project-report-final/main.tex'],
      ['Test cases', base + repo + '/blob/master/Test_Case.xlsx'],
    );
  if (i === 1) links.push(['API documentation', more[1] + '/docs']);
  if (i === 10) links.push(['FinAgent 2.0', 'finagent-2.html']);
  const tint = colors[i % colors.length];
  const stages = flow.split('|');
  const diagram =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="620" viewBox="0 0 1000 620"><rect width="1000" height="620" fill="#16171d"/><g font-family="Arial,sans-serif" fill="white"><text x="60" y="83" font-size="38">' +
    name +
    '</text><text x="60" y="124" font-size="21" fill="' +
    tint +
    '">' +
    focus +
    '</text>' +
    stages
      .map((s, j) => {
        const x = 180 + j * 320;
        return (
          '<g transform="translate(' +
          x +
          ' 325)">' +
          (j < 2
            ? '<path d="M92 0H228l-12 -9m12 9l-12 9" stroke="' +
              tint +
              '" stroke-width="2.5" fill="none"/>'
            : '') +
          Array.from(
            { length: 15 },
            (_, k) =>
              '<ellipse rx="' +
              (80 - k * j * 1.6) +
              '" ry="' +
              (13 + k * 3) +
              '" fill="none" stroke="' +
              tint +
              '" stroke-width="2" transform="rotate(' +
              (k * ((i % 4) + 4) + j * 45) +
              ')"/>',
          ).join('') +
          '<text text-anchor="middle" y="153" font-size="26">' +
          s +
          '</text></g>'
        );
      })
      .join('') +
    '<text x="60" y="576" fill="#ccc" font-size="20">' +
    stack +
    '</text></g></svg>';
  fs.writeFileSync('dist/' + slug + '.svg', diagram);
  return {
    name,
    desc,
    slug,
    focus,
    group,
    stack,
    stages,
    problem,
    build,
    tint,
    links,
    url: slug + '.html',
    img: slug === 'meridian' ? 'meridian-map.png' : i < 6 ? 'demo' + imgs[i] + '.jpg' : slug + '.svg',
  };
});
const template = fs
  .readFileSync('template.html', 'utf8')
  .replaceAll('href="#work"', 'href="work.html"')
  .replaceAll('href="#about"', 'href="about.html"')
  .replaceAll('href="#contact"', 'href="contact.html"');
const part = (a, b) =>
  template.slice(template.indexOf(a), template.indexOf(b, template.indexOf(a)));
const hero = part('<header', '</header>') + '</header>';
const nav = part('<nav>', '</nav>') + '</nav>';
const menu = part('<button id="toggle"', '<main>');
const footer = part('<footer', '<script')
  .replace('href="mailto:rahulxdadwal@gmail.com"', 'href="contact.html"')
  .replace(
    '<div class="social">',
    '<div class="clock">Patiala, India · <time></time> IST</div><div class="social">',
  );
const experience = `<section class="career">
<h2>Experience</h2>
<article><div><h3>Optum</h3><p>Technology Development Program Intern</p></div><small class="incoming">Incoming</small></article>
<article><div><h3>Samsung PRISM</h3><p>Research Intern</p><p class="detail">Knowledge distillation for packet classification and network anomaly detection.</p></div><small>From Jul 2026</small></article>
<article><div><h3>Cisco Networking Academy</h3><p>Cisco AICTE Virtual Internship in Artificial Intelligence</p></div><small>Jun – Aug 2026</small></article>
<article><div><h3>Thapar Institute</h3><p>Research Intern · Experiential Learning Centre</p><p class="detail">Gas detection using data from multiple sensors on a drone.</p></div><small>Jun – Jul 2026</small></article>
</section>`;
const resumeOnly = (html) => `<template data-resume>${html}</template>`;
const resumePdf = 'Rahul-Dadwal-Resume.pdf';
const resume = resumeOnly(`<a class="resume" href="${resumePdf}" download>Download résumé</a>`);
function portrait(home) {
  const heading = home ? 'h2' : 'h1';
  return `<div class="portrait"><div><p class="eyebrow">About me</p><${heading} class="profile-name">Rahul Dadwal</${heading}>
<p class="lead">I’m a computer science student at Thapar Institute, a research intern with Samsung PRISM and an incoming intern at Optum.</p>
<div class="actions">${resume}<a class="resume" href="${home ? 'about.html' : 'contact.html'}">${home ? 'Full profile' : 'Get in touch'}</a></div></div>
<canvas id="knot" aria-hidden="true"></canvas></div>
`;
}
const about = `<section class="subpage inner profile" id="profile">${portrait(true)}${experience}</section>`;
function page(file, title, content, mode = 'sub') {
  const home = mode === 'home',
    contact = mode === 'contact';
  const url = 'https://rahulxdadwal.github.io/portfolio/';
  const social = `
<meta property="og:type" content="website">
<meta property="og:title" content="${home ? 'Rahul Dadwal — Software Engineering &amp; Applied AI' : title + ' · Rahul Dadwal'}">
<meta property="og:description" content="Explore my work in applied AI, software engineering and machine learning research.">
<meta property="og:url" content="${home ? url : url + file}">
<meta property="og:image" content="${url}preview.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Rahul Dadwal — Software Engineering and Applied AI">
<meta name="twitter:card" content="summary_large_image">`;
  const head = template
    .split('<header')[0]
    .replace('</head>', social + '\n</head>')
    .replace('<title>', '<title>' + title + ' · ')
    .replace(
      '</head><body>',
      '<link rel="stylesheet" href="motion.css"><link rel="stylesheet" href="profile.css"></head><body class="' +
        mode +
        '">',
    );
  fs.writeFileSync(
    'dist/' + file,
    head +
      (home ? hero : nav.replace('#home', 'index.html').replace('<nav>', '<nav id="home">')) +
      menu.replace('#home', 'index.html') +
      '<main>' +
      content +
      '</main>' +
      (contact
        ? part('<div class="social">', '</footer>').replace('</div>\n</div>', '</div>')
        : footer) +
      '<div id="preview" aria-hidden="true"><div></div><b>View</b></div><div id="meter"></div><dialog id="zoom"><button aria-label="Close preview">×</button></dialog><script src="app.js"></script>' +
      (home ? '<script src="orb.js"></script>' : '') +
      '</body></html>',
  );
}
function row(p) {
  return (
    '<a class="project" data-group="' +
    p.group +
    '" style="--tint:' +
    p.tint +
    '" href="' +
    p.url +
    '"><div class="tile"><img alt="" src="' +
    p.img +
    '"></div><span>' +
    p.name +
    '</span><small>' +
    p.focus +
    '</small></a>'
  );
}
const archive =
  '<details class="all"><summary>All repositories <sup>' +
  repos.length +
  '</sup></summary><div id="archive">' +
  repos.map((r) => link(r, base + r)).join('') +
  '</div></details>';
const rails = [
  projects.slice(0, 5),
  [projects[5], projects[3], projects[4], projects[0], projects[1]],
]
  .map(
    (list) =>
      '<div class="strip">' +
      list
        .map(
          (p) =>
            '<a href="' +
            p.url +
            '" style="background:' +
            p.tint +
            '"><img src="' +
            p.img +
            '" alt="' +
            p.name +
            '"></a>',
        )
        .join('') +
      '</div>',
  )
  .join('');
page(
  'index.html',
  'Home',
  about +
    part('<section id="work"', '<div id="projects">') +
    '<div id="projects">' +
    projects.slice(0, 7).map(row).join('') +
    '</div><a class="more resume" href="work.html">All 14 projects</a>' +
    archive +
    '<div class="gallery">' +
    rails +
    '</div></section>',
  'home',
);
page(
  'work.html',
  'Work',
  '<section class="subpage"><h1 class="inner">Project archive</h1><div class="filters inner">' +
    ['All', 'AI', 'ML', 'Vision', 'Software']
      .map((v, i) => '<button aria-pressed="' + !i + '">' + v + '</button>')
      .join('') +
    '<button class="layout" aria-pressed="false">Grid view</button></div><div id="projects">' +
    projects.map(row).join('') +
    '</div>' +
    archive +
    '</section>',
);
const sections = [
  [
    'Education',
    [
      [
        'Thapar Institute',
        'B.E. Computer Science & Engineering · 2024–2028 · Patiala<br>9.24/10 CGPA · 580+ problems solved on ' +
          link('CodeChef', 'https://www.codechef.com/users/rahulxdadwal') +
          '.',
      ],
      [
        'Cambridge International School',
        'Dasuya · CBSE<br>Class XII · 82.4% &nbsp; Class X · 96.8%',
      ],
    ],
  ],
  [
    'Technologies by project',
    [
      [
        link('MERIDIAN', 'meridian.html'),
        'On-device search · MiniLM, ONNX Runtime Web, WebAssembly, UMAP and IndexedDB',
      ],
      [
        link('FinAgent 2.0', 'finagent-2.html'),
        'Agent orchestration and retrieval · LangGraph, FastAPI, Python and hybrid search with BM25',
      ],
      [
        link('SmartWaste360', 'smartwaste.html'),
        'Computer vision and forecasting · PyTorch, MaxViT, DenseNet and LSTM',
      ],
      [link('OpenEnv', 'openenv.html'), 'Agent evaluation · OpenEnv, Docker, Python and FastAPI'],
      [
        link('Repair desk', 'repair.html'),
        'Relational data modelling · MySQL, SQL stored procedures and Flask',
      ],
    ],
  ],
  [
    'Awards & recognition',
    [
      [
        'Innovation Award',
        'Agentic AI Hackathon · Ulster University, UK · 2025<br>Team REAPERS with Jyotsna Sachdeva. ' +
          link('Explore FinAgent', 'finagent.html'),
      ],
      [
        'Finalist',
        'Meta PyTorch OpenEnv Hackathon · 2026<br>AI for Sustainability Hackathon · Canadian University Dubai · 2026<br>Cyber AI Hackathon · University of Derby, UK · 2025',
      ],
      ['Third place', 'ZetaLeap AI Showcase · Build with Claude · 2026'],
    ],
  ],
  [
    'Leadership',
    [
      [
        'Rotaract Club',
        'Joint Secretary · From May 2025<br>I coordinated volunteer teams and blood donation drives involving more than 400 participants.',
      ],
      [
        'Punjab flood relief',
        'September–October 2025<br>I led a campus donation drive that raised ₹40,000 and coordinated food and water supplies with Global Sikhs.',
      ],
      [
        'MUDRA',
        'Management Head · From May 2025<br>I led a team of more than 20 people across five major cultural events and DJ nights for over 700 attendees.',
      ],
      [
        'Microsoft Learn Student Chapter',
        'Technical team · August 2024 – January 2025<br>I contributed to projects and hands-on programming workshops.',
      ],
    ],
  ],
  [
    'Learning & credentials',
    [
      [
        'McKinsey.org',
        'Forward program · December 2026<br>Problem solving, communication and adaptability.',
      ],
      [
        'Cisco Networking Academy',
        'June 2026 · Introduction to Modern AI, Data Analytics Essentials and Apply AI — Analyze Customer Reviews. ' +
          link('Credly profile', 'https://www.credly.com/users/rahulxdadwal'),
      ],
      [
        'Workshops',
        'ZetaLeap’s Build with Claude, Xebia’s workshop on retrieval-augmented generation, cloud computing training and Secure Intelligence cybersecurity workshop.',
      ],
    ],
  ],
];
const profile = sections
  .map(
    ([title, items]) =>
      '<section><h2>' +
      title +
      '</h2>' +
      items.map(([h, t]) => '<article><h3>' + h + '</h3><p>' + t + '</p></article>').join('') +
      '</section>',
  )
  .join('');
page(
  'about.html',
  'About',
  `<section class="subpage inner profile">
${portrait(false)}${experience}${profile}</section>`,
);
page(
  'contact.html',
  'Contact',
  '<section class="inner subpage"><h1>Get in touch</h1><div class="contactgrid"><form><label>Your name<input required maxlength="90" autocomplete="name" name="person"></label><label>Email<input type="email" required name="email" autocomplete="email"></label><label>Subject<input required maxlength="140" name="subject"></label><label>Message<textarea required name="message" maxlength="1500" rows="4"></textarea></label><button class="resume">Open email draft</button><p>This opens your email app. You can review the draft before sending.</p></form><aside><a class="email" href="mailto:rahulxdadwal@gmail.com">rahulxdadwal@gmail.com</a><button class="copy">Copy email</button><p>Patiala, India · <time></time> IST</p>' +
    resume +
    '</aside></div></section>',
  'contact',
);
projects.forEach((p, i) => {
  const next = projects[(i + 1) % projects.length];
  // Projects without a public link use the résumé only in the recruiter view.
  const links = p.links.length ? p.links : [['Résumé', resumePdf]];
  const [label, url] = links[1] || links[0];
  const action = `<a class="circle" href="${url}" target="_blank" rel="noopener">${label}</a>`;
  const resources = `<div class="links">${links.map((l) => link(...l)).join('')}</div>`;
  page(
    p.url,
    p.name,
    '<section class="subpage case"><div class="inner"><a class="trail" href="work.html">All projects</a><h1>' +
      p.name +
      '</h1><div class="meta"><p><small>Focus</small>' +
      p.focus +
      '</p><p><small>Stack</small>' +
      p.stack +
      '</p></div></div><div class="showcase" style="background:' +
      p.tint +
      '"><button class="enlarge" aria-label="Enlarge ' +
      p.name +
      ' preview"><img src="' +
      p.img +
      '" alt="' +
      p.name +
      (p.slug === 'meridian' ? ' spatial map with four research notes' : i < 6 ? ' website' : ' workflow diagram') +
      '"></button>' +
      (p.links.length ? action : resumeOnly(action)) +
      '</div><div class="inner"><h2>' +
      p.desc +
      '</h2><div class="bio"><p>' +
      p.problem +
      '</p><p>' +
      p.build +
      '</p></div>' +
      (p.links.length ? resources : resumeOnly(resources)) +
      '<div class="steps" style="--tint:' +
      p.tint +
      '">' +
      p.stages
        .map(
          (s, j) =>
            '<button aria-pressed="' +
            !j +
            '" data-note="' +
            notes[i][j] +
            '"><i style="--n:' +
            j +
            '"></i>' +
            s +
            '</button>',
        )
        .join('') +
      '</div><p class="note" aria-live="polite">' +
      notes[i][0] +
      '</p>' +
      (p.slug === 'meridian'
        ? '<button class="enlarge" aria-label="Enlarge passage inspector"><img src="meridian-detail.png" alt="Meridian shows the Network partitions passage beside ranked search results."></button>'
        : i < 6
        ? '<button class="enlarge" aria-label="Enlarge workflow"><img src="' +
          p.slug +
          '.svg" alt="' +
          p.name +
          ' workflow"></button>'
        : '') +
      '</div></section><section class="next"><h2 class="inner label">Next project</h2>' +
      row(next) +
      '</section>',
  );
});
