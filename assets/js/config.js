const project_name = `Designing the Human-Robot Boundary: From Human Guidance to Robot Autonomy in Real-World Deployment`
const proj_small_caps = `<span class="small-caps"></span>`
const conference_details = ['Humanoids 2026', 'https://2026.ieee-humanoids.org/', 'Santa Clara Convention Center', 'assets/images/Humanoids-2026.webp', '']
const workshop_date = `December 7, 2026`

// Invited speakers to be announced
const talk_speaker_details = {
    'horii':
    ['Takato Horii',
     'assets/images/speakers/horii.jpg',
     'Associate Professor',
     'The University of Osaka',
     'https://www.takatohorii.jp/',
     '',
     '',
     ''],
    'zeng':
    ['Andy Zeng',
     'assets/images/speakers/zeng.jpg',
     'Co-founder & Chief Scientist',
     'Generalist',
     'https://andyzeng.github.io/',
     '',
     '',
     ''],
    'gu':
    ['Shixiang Shane Gu',
     'assets/images/speakers/gu.jpg',
     'Senior Staff Research Scientist',
     'Google DeepMind',
     'https://sites.google.com/view/gugurus/',
     '',
     '',
     ''],
    'chen':
    ['Xiangyu Chen',
     'assets/images/speakers/chen.webp',
     'Founder & CEO',
     'IO-AI TECH',
     'https://io-ai.tech/en/about/#:~:text=Meet%20the%20founders-,Xiangyu%20Chen,-Founder%20%26%20CEO',
     '',
     '',
     ''],
    'ding':
    ['Yu Ding',
     'assets/images/speakers/ding.jpg',
     'Head of ML',
     'RoboForce',
     'https://roboforce.ai/',
     'Building Robot Intelligence for the Hardest Work',
     'RoboForce is a frontier physical AI provider building robots for demanding industrial work. The talk will share how lessons from deployment shape our research on robotics models and how vision and touch can help robots work more reliably.',
     ''],
    'morgenstein':
    ['Kyle Morgenstein',
     'assets/images/speakers/morgenstein.jpg',
     'RL Lead',
     'Apptronik',
     'https://www.kylemorgenstein.com/',
     '',
     '',
     ''],
    'liu':
    ['Huihan Liu',
     'assets/images/speakers/liu.jpg',
     '',
     'Amazon FAR',
     'https://huihanl.github.io/',
     'Pretrained Vision-Language-Action Models are Surprisingly Resistant to Forgetting in Continual Learning',
     'Continual learning is a long-standing challenge in robot policy learning, where a policy must acquire new skills over time without catastrophically forgetting previously learned ones. While prior work has extensively studied continual learning in relatively small behavior cloning (BC) policy models trained from scratch, its behavior in modern large-scale pretrained Vision-Language-Action (VLA) models remains underexplored. In this work, we find that pretrained VLAs are remarkably resistant to forgetting compared with smaller policy models trained from scratch. Simple Experience Replay (ER) works surprisingly well on VLAs, sometimes achieving zero forgetting even with a small replay data size. Our analysis reveals that pretraining plays a critical role in downstream continual learning performance: large pretrained models mitigate forgetting with a small replay buffer size while maintaining strong forward learning capabilities. Furthermore, we find that VLAs can retain relevant knowledge from prior tasks despite performance degradation during learning new tasks. This knowledge retention enables rapid recovery of seemingly forgotten skills through finetuning. Together, these insights imply that large-scale pretraining fundamentally changes the dynamics of continual learning, enabling models to continually acquire new skills over time with simple replay.',
     ''],
}


const organizers_talk_details = {
    'yamazaki':
    ['Kashu Yamazaki',
     'assets/images/organizers/yamazaki.webp',
     'PhD Student',
     'Carnegie Mellon University',
     'https://kashu7100.github.io/',
     '',
     '',
     ''],
    'kawaharazuka':
    ['Kento Kawaharazuka',
     'assets/images/organizers/kawaharazuka.png',
     'Lecturer',
     'The University of Tokyo',
     'https://haraduka.github.io',
     '',
     '',
     ''],
    'obinata':
    ['Yoshiki Obinata',
     'assets/images/organizers/obinata.jpg',
     'Project Assistant Professor',
     'The University of Tokyo',
     'https://www.yoshikiobinata.com/',
     '',
     '',
     ''],
    'seo':
    ['Mingyo Seo',
     'assets/images/organizers/seo.png',
     'Assistant Professor',
     'University of Central Florida',
     'https://mingyoseo.com/',
     '',
     '',
     ''],
}

const organizers_details = [
  ['Yoshiki Obinata', 'assets/images/organizers/obinata.jpg', 'Project Assistant Professor', 'The University of Tokyo, Japan', 'https://www.yoshikiobinata.com/'],
  ['Kento Kawaharazuka', 'assets/images/organizers/kawaharazuka.png', 'Lecturer', 'The University of Tokyo, Japan', 'https://haraduka.github.io'],
  ['Mingyo Seo', 'assets/images/organizers/seo.png', 'Assistant Professor', 'University of Central Florida, USA', 'https://mingyoseo.com/'],
  ['Kashu Yamazaki', 'assets/images/organizers/yamazaki.webp', 'PhD Student', 'Carnegie Mellon University, USA', 'https://kashu7100.github.io/'],
  ['Marina Y. Aoyama', 'assets/images/organizers/aoyama.jpg', 'PhD Student', 'The University of Edinburgh, UK', 'https://sites.google.com/view/marinayaoyama/'],
]

const accepted_presentations = [
]

const org_affiliation_logos = [
]

// event-alias, time slot, event name, person alias from talk_speaker_details, ppt mode
// Last two fields apply to invited and organizer talks.
const schedule = [
  ['welcome', '9:00 – 9:10', 'Welcome talk'],
  ['inv-talk', '9:10 – 9:35', '', 'morgenstein', ''],
  ['inv-talk', '9:35 – 10:00', '', 'horii', ''],
  ['org-talk', '10:00 – 10:15', '', 'obinata', ''],
  ['poster-setup', '10:15 – 10:25', 'Poster / Demo Setup'],
  ['lightning-talk', '10:25 – 10:30', 'Poster Lightning Talks — Group 1'],
  ['coffee-break', '10:30 – 11:00', 'Poster / Demo Session 1 and Coffee break'],
  ['inv-talk', '11:10 – 11:35', '', 'liu', ''],
  ['inv-talk', '11:35 – 12:00', '', 'zeng', ''],
  ['org-talk', '12:00 – 12:15', '', 'kawaharazuka', ''],
  ['lunch-break', '12:30 – 13:30', 'Lunch'],
  ['inv-talk', '13:40 – 14:05', '', 'chen', ''],
  ['inv-talk', '14:05 – 14:30', '', 'ding', ''],
  ['org-talk', '14:30 – 14:45', '', 'seo', ''],
  ['lightning-talk', '14:45 – 14:50', 'Poster Lightning Talks — Group 2'],
  ['coffee-break', '15:00 – 15:30', 'Poster / Demo Session 2 and Coffee break'],
  ['inv-talk', '15:30 – 15:55', '', 'gu', ''],
  ['org-talk', '15:55 – 16:10', '', 'yamazaki', ''],
  ['disc', '16:10 – 16:40', 'Panel discussion'],
  ['award', '16:50 – 17:00', 'Award & Closing Remarks'],
]
