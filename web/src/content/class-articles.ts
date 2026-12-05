/*
 * The live site's full article text for each class page, kept word for word
 * (CLAUDE-CODE-PROMPT §4: "Keep all content"). It sits in the collapsed
 * "Everything about…" section: in the HTML for search engines, closed for people.
 *
 * GENERATED from design-handoff/content/classes.json (9 classes) and the Abacus
 * design (ProgramAbacus.dc.html) with the rules of generators/classpage.py.
 * Edit the text here directly from now on.
 */
import type { ClassKey } from "./classes";

export type ArticleBlock =
  | { t: "h3"; text: string }
  | { t: "p"; text: string; lead?: string }
  | { t: "ul"; items: readonly string[] };

export const classArticles: Record<ClassKey, readonly ArticleBlock[]> = {
  abacus: [
    {
      t: "h3",
      text: "Why are Abacus classes important for brain development and fast calculation in kids?",
    },
    {
      t: "p",
      text: "Brain Yoga Classes offer one of the best Abacus classes for kids who need better concentration, faster calculation skills, and stronger memory from an early age.",
    },
    {
      t: "p",
      text: "Our Abacus program is specially designed for young children to develop their brain during the most important learning years. It helps children perform calculations quickly without using fingers or calculators, building confidence in maths from the start.",
    },
    {
      t: "p",
      text: "In today’s digital world, children are becoming more dependent on screens and shortcuts, which reduces their ability to focus and think independently. That is why many parents now actively search for abacus classes for kids that focus on real brain development instead of just academic learning.",
    },
    {
      t: "h3",
      text: "What Are The Benefits of Abacus?",
    },
    {
      t: "p",
      lead: "How do Abacus classes improve concentration, memory and mental maths skills?",
      text: "Abacus works by training both sides of the brain through visualization and practice. Children first learn using beads and gradually shift to solving calculations mentally.",
    },
    {
      t: "p",
      text: "With consistent training, children develop:",
    },
    {
      t: "ul",
      items: [
        "Faster calculation speed",
        "Better concentration",
        "Strong memory retention",
      ],
    },
    {
      t: "p",
      text: "This method improves overall thinking ability and helps children perform better in school as well as daily activities.",
    },
    {
      t: "p",
      text: "Parents looking for effective mental maths classes for kids often choose Abacus because it builds long-term cognitive skills.",
    },
    {
      t: "h3",
      text: "Why Do Children Today Need Abacus Training More Than Ever?",
    },
    {
      t: "p",
      text: "Most children today struggle with short attention span, lack of focus, and fear of maths. This happens due to increased screen time and reduced mental practice.",
    },
    {
      t: "p",
      text: "Abacus provides a structured way to train the brain and improve these areas. It helps children stay attentive, process information faster, and solve problems with confidence. That is why Abacus is widely recommended as one of the most effective brain development classes for children.",
    },
    {
      t: "h3",
      text: "What Do Children Learn By Doing Abacus?",
    },
    {
      t: "p",
      text: "After completing the program, children show noticeable improvement in:",
    },
    {
      t: "ul",
      items: [
        "Mental calculation ability",
        "Focus and attention span",
        "Academic confidence",
        "Logical thinking skills",
      ],
    },
    {
      t: "p",
      text: "Children who once found maths difficult start solving problems quickly and accurately.",
    },
    {
      t: "h3",
      text: "Why Choose Brain Yoga Classes for Abacus Training?",
    },
    {
      t: "p",
      text: "We focus on actual results and improvement:",
    },
    {
      t: "ul",
      items: [
        "Step-by-step structured learning",
        "Individual attention for every child",
        "Regular practice sessions",
        "Supportive and child-friendly environment",
      ],
    },
    {
      t: "p",
      text: "Our goal is to ensure that every child develops strong brain skills, not just basic calculation ability.",
    },
    {
      t: "h3",
      text: "Is This the Right Age to Start Abacus Classes?",
    },
    {
      t: "p",
      text: "Yes. Early childhood is the best time to train the brain. Starting at the right age helps children build strong learning habits, better focus, and faster thinking ability that stays with them for life.",
    },
  ],
  vedic: [
    {
      t: "h3",
      text: "What Are Vedic Maths Classes?",
    },
    {
      t: "p",
      text: "Vedic Maths is based on ancient Indian techniques that help solve complex calculations quickly without lengthy steps. It makes maths simpler, faster, and more interesting for students who otherwise find it difficult or time-consuming.",
    },
    {
      t: "p",
      text: "Brain Yoga Classes offers one of the best Vedic Maths classes for students who want to improve calculation speed, accuracy, and confidence in mathematics. Our Vedic Maths course is specially designed for school students as well as those preparing for competitive exams like UPSC, CSAT, SSC, Banking, NDA and other entrance exams where time and accuracy matter the most.",
    },
    {
      t: "p",
      text: "Students today face time pressure in exams and often lose marks due to slow calculations. That is why many parents now actively look for Vedic Maths classes for students that can give their child a real advantage.",
    },
    {
      t: "h3",
      text: "How Does Vedic Maths Help Students?",
    },
    {
      t: "p",
      text: "Vedic Maths focuses on smart techniques instead of traditional long methods. It trains the brain to process numbers faster and more efficiently. With regular practice, students learn to:",
    },
    {
      t: "ul",
      items: [
        "Solve calculations in seconds",
        "Reduce mistakes in exams",
        "Improve accuracy under pressure",
      ],
    },
    {
      t: "p",
      text: "Our structured approach ensures that students understand each concept step-by-step with proper guidance, practice worksheets, and continuous improvement tracking. This is especially useful for students preparing for competitive exams where speed is a key factor.",
    },
    {
      t: "h3",
      text: "Can Vedic Maths Help Students Struggling With Maths?",
    },
    {
      t: "p",
      text: "Many students are scared of mathematics. But struggle isn’t just faced by your child; in fact today many students struggle with maths because methods are lengthy and confusing, lack of practice reduces confidence, and time pressure creates stress.",
    },
    {
      t: "p",
      text: "But by choosing Brain Yoga Classes, you are opting for the best Vedic Maths classes near you, which are changing the approach of normal education and teaching through the method of Vedic times teaching. Instead of memorising steps, students learn patterns and shortcuts that make problem-solving quicker and easier. This reduces fear and builds confidence naturally.",
    },
    {
      t: "h3",
      text: "What Will Your Child Gain from Vedic Maths?",
    },
    {
      t: "p",
      text: "After completing the course, students experience clear improvements:",
    },
    {
      t: "ul",
      items: [
        "Faster problem-solving ability",
        "Better performance in exams",
        "Increased confidence in maths",
        "Strong logical thinking skills",
      ],
    },
    {
      t: "p",
      text: "The program not only improves marks but also develops a sharper and more active mind.",
    },
    {
      t: "h3",
      text: "Why Choose Brain Yoga Classes for Vedic Maths?",
    },
    {
      t: "ul",
      items: [
        "We focus on practical results, not just teaching.",
        "Step-by-step learning approach",
        "Regular practice and revision",
        "Individual attention to each student",
        "Proven improvement in speed and accuracy",
      ],
    },
    {
      t: "p",
      text: "If your child is preparing for exams or struggling with calculation speed, this is the right time to start.",
    },
  ],
  hindi: [
    {
      t: "h3",
      text: "Why Are Hindi Classes Important Today?",
    },
    {
      t: "p",
      text: "Today many children grow up focusing more on English, while Hindi slowly becomes a weak area. Over time, they start finding it difficult to read properly, write without mistakes, or understand what is being taught in school. The problem is not the child. The problem is how the language is taught. Hindi is often portrayed as a complex subject, full of rules, and difficult to learn, which leads children to lose interest early.",
    },
    {
      t: "p",
      text: "At Brain Yoga Classes, we change this approach completely. We teach Hindi in a way that feels simple and natural. Just like a child learns to speak, we help them read, write, and understand step by step not just by filling their copies with notes. That is exactly what we focus on.",
    },
    {
      t: "h3",
      text: "Why Are Parents Choosing Hindi Classes?",
    },
    {
      t: "p",
      text: "Parents today understand the importance of English, but they also realise that ignoring Hindi creates gaps in learning from our surroundings. A child who is not comfortable in Hindi often struggles in exams, school instructions, and even basic communication.",
    },
    {
      t: "p",
      text: "Even educated parents now choose Hindi classes because:",
    },
    {
      t: "ul",
      items: [
        "Strong Hindi improves overall academic performance",
        "It helps in a better understanding of subjects in school",
        "It builds confidence in reading and writing",
        "It connects children to their roots and daily communication",
      ],
    },
    {
      t: "p",
      text: "We give equal importance to both English and Hindi, because both are necessary for a child’s complete development.",
    },
    {
      t: "h3",
      text: "What Makes Our Hindi Classes Different?",
    },
    {
      t: "p",
      text: "Most centres focus only on finishing school work. Children copy answers but do not understand the language. This creates confusion and fear.",
    },
    {
      t: "p",
      text: "We work differently. We understand that every child learns at a different pace and has a different level of comfort with Hindi. Our approach focuses on:",
    },
    {
      t: "ul",
      items: [
        "Making Hindi easy instead of complicated",
        "Teaching in a way that builds children's interest",
        "Exercises like storytelling, role-plays and fun activities to signal their brain neurons",
      ],
    },
    {
      t: "h3",
      text: "What Will Your Child Gain?",
    },
    {
      t: "p",
      text: "With proper guidance and practice, children show real improvement in reading Hindi smoothly, writing clearly without mistakes, understanding lessons in school, and speaking with confidence. They stop memorising and start understanding.",
    },
  ],
  handwriting: [
    {
      t: "h3",
      text: "Why Do Children Lose Marks Even When They Know the Answer?",
    },
    {
      t: "p",
      text: "Many parents notice this: The child studies well, answers correctly, but marks are still low. When you look closely, the issue is not knowledge; it is presentation. If the writing is unclear, cramped, or uneven, the answer is hard to read, regardless of the language. Teachers move on, and the child loses marks.",
    },
    {
      t: "p",
      text: "This is where handwriting becomes important not for beauty, but for clarity. A child should be able to write in a way that anyone can read without effort.",
    },
    {
      t: "h3",
      text: "What Is Actually Wrong with the Way Children Write?",
    },
    {
      t: "p",
      text: "Most children are never taught how to write properly. They are told to write more, write faster, and complete work. No one shows them how letters should sit on the line, how much space to leave, or how to hold the pencil correctly.",
    },
    {
      t: "p",
      text: "Over time, each child creates their own style. Some write too big, some too small, some join letters wrongly, and some press too hard. These habits become fixed, and then writing starts looking messy even after practice. The problem is not the child; just the right method is missing.",
    },
    {
      t: "h3",
      text: "What Do We Do Differently at Brain Yoga Classes?",
    },
    {
      t: "p",
      text: "We do not start with pages of writing. We first slow things down. We observe how the child writes, where the mistake is, and why it is happening. Then we correct one thing at a time. If spacing is wrong, we fix spacing. If letters are not clear, we fix formation. If speed is the issue, we first fix control.",
    },
    {
      t: "p",
      text: "Children are not asked to write more. They are shown how to write better. We also use guided sheets and short practice tasks instead of long, boring pages.",
    },
    {
      t: "h3",
      text: "How Does a Child Improve?",
    },
    {
      t: "p",
      text: "Improvement does not happen in one day. It happens when small mistakes are corrected regularly. Children practise in a way that:",
    },
    {
      t: "ul",
      items: [
        "Each letter becomes clear and readable.",
        "Words are spaced properly.",
        "Writing stays neat even after a full page.",
        "Speed improves only after control is built.",
      ],
    },
    {
      t: "p",
      text: "We also make children recheck their own writing. This habit alone changes how they write in school.",
    },
    {
      t: "h3",
      text: "What Changes Will You See?",
    },
    {
      t: "p",
      text: "Writing becomes easier to read. School notebooks start looking neat. Teachers stop complaining about handwriting. Children feel less pressure while writing. Most importantly, the child stops rushing and starts writing with control.",
    },
  ],
  speaking: [
    {
      t: "h3",
      text: "Why does a child stay silent even when they know the answer?",
    },
    {
      t: "p",
      text: "Have you ever noticed your child knows the answer at home but becomes quiet in class or in front of others? This is very common. It is not because the child does not understand. It is because they are not comfortable expressing their thoughts in front of people. Schools focus on writing and learning, but speaking is often left to chance. Over time, this hesitation becomes a habit.",
    },
    {
      t: "p",
      text: "At Brain Yoga Classes, we treat speaking as a daily skill, not a one-time activity. Parents who search for public speaking classes for kids are usually not looking for stage performance. They want their child to speak normally and confidently in everyday situations. That is exactly where we begin.",
    },
    {
      t: "h3",
      text: "What actually happens when a child tries to speak?",
    },
    {
      t: "p",
      text: "When a child is suddenly asked to speak, they worry about forgetting words. They think others might laugh. They are unsure how to start. So even before they speak, they lose confidence.",
    },
    {
      t: "p",
      text: "Children need a system. They need small steps that make speaking feel safe and natural. That is why many parents today look for communication skills classes for students where children are guided properly instead of being pushed.",
    },
    {
      t: "h3",
      text: "So what do we actually do in class?",
    },
    {
      t: "p",
      text: "We do not start with speeches. We start with comfort. Children begin with simple activities:",
    },
    {
      t: "ul",
      items: [
        "Talking about something they like",
        "Answering small questions",
        "Speaking in pairs before speaking in a group",
        "Listening and responding to others",
      ],
    },
    {
      t: "p",
      text: "Once they get used to speaking, we slowly move to short presentations, storytelling, topic-based speaking, and expressing opinions clearly.",
    },
    {
      t: "h3",
      text: "What skills does a child actually develop?",
    },
    {
      t: "p",
      text: "We do not just make children speak. We teach them how to speak. They learn:",
    },
    {
      t: "ul",
      items: [
        "How to begin without hesitation",
        "How to organise thoughts before speaking",
        "How to speak clearly so others understand",
        "How to stay calm while speaking",
      ],
    },
    {
      t: "h3",
      text: "Why do many classes not give real results?",
    },
    {
      t: "p",
      text: "A child memorises a speech, performs once, and then goes back to the same hesitation. Confidence comes from repetition. From speaking again and again in different situations.",
    },
    {
      t: "p",
      text: "At Brain Yoga Classes, every child gets time to speak in each session. Practice is regular, mistakes are corrected gently, and progress is built step by step.",
    },
  ],
  tuition: [
    {
      t: "h3",
      text: "Why Do Students Need Proper Tuition Support Today?",
    },
    {
      t: "p",
      text: "School teaching is often fast, lacking attention on each student and not every child is able to understand everything in the same explained concept or theory. Many students hesitate to ask doubts in class and slowly start falling behind. But that’s not the issue with Brain Yoga unlike other tuition classes.",
    },
    {
      t: "p",
      text: "At Brain Yoga Classes, we provide tuition classes for students from Class I to X where every child is guided properly and every concept is explained until it is fully understood. Parents searching for tuition classes near me usually want a place where their child is not ignored. That is exactly what we focus on.",
    },
    {
      t: "h3",
      text: "What Is Different About Our Tuition Classes?",
    },
    {
      t: "p",
      text: "Most tuition centres only focus on completing homework or finishing the syllabus. Children attend classes but still remain confused, unaware of their chapters, confused over concepts and in fear of marking. We focus on:",
    },
    {
      t: "ul",
      items: [
        "Teaching until the child understands",
        "Giving time to every student",
        "Explaining basics before moving ahead",
        "Regular checking of progress",
      ],
    },
    {
      t: "p",
      text: "We do not rush. We make sure learning is complete.",
    },
    {
      t: "h3",
      text: "What Do Students Learn Here?",
    },
    {
      t: "p",
      text: "Students are taught in a simple and clear way so they do not feel pressure. They receive chapter wise explanation of subjects, proper notes for easy revision, homework support and practice, and regular tests to check understanding.",
    },
    {
      t: "h3",
      text: "How Brain Yoga Classes Solves This Problem",
    },
    {
      t: "p",
      text: "Many tuition centres fail students because there are too many students in one batch, no personal attention, and only focus on completing syllabus. We focus on each child, not just the class.",
    },
    {
      t: "ul",
      items: [
        "Small batches so every child gets attention",
        "Doubt solving in every session",
        "Extra help for weak subjects",
        "Regular communication with parents",
      ],
    },
    {
      t: "h3",
      text: "What Will Your Child Gain?",
    },
    {
      t: "p",
      text: "With regular learning, students improve in school marks and performance, understanding of subjects, confidence during exams, and focus and study habits. Children who were earlier confused start studying on their own.",
    },
  ],
  english: [
    {
      t: "h3",
      text: "Why Are Spoken English Classes Important for Children Today?",
    },
    {
      t: "p",
      text: "In today’s world, English is not just a subject but an equally important spoken language. Even in schools and all their cultural programs, students with clear pronunciation and language are preferred more.",
    },
    {
      t: "p",
      text: "At Brain Yoga Classes, we offer one of the best spoken English classes for children, especially for those who want to improve their speaking skills, pronunciation, and gain an upper hand in the language from an early stage.",
    },
    {
      t: "h3",
      text: "What Do Children Learn in Spoken English Classes?",
    },
    {
      t: "p",
      text: "Spoken English is not about memorising grammar rules or huge long spellings. It is about learning and understanding how to use the language naturally in daily life without making mistakes.",
    },
    {
      t: "p",
      text: "Children are taught step by step to:",
    },
    {
      t: "ul",
      items: [
        "Understand the logic behind the languages grammar and words",
        "Speak clearly with correct pronunciation",
        "Use proper grammar while speaking",
        "Build a strong vocabulary",
        "Form sentences confidently without hesitation",
      ],
    },
    {
      t: "p",
      text: "Through regular speaking practice, children slowly become comfortable expressing their thoughts in English.",
    },
    {
      t: "h3",
      text: "Why Children Struggle with English Speaking?",
    },
    {
      t: "p",
      text: "Many children understand English but hesitate while speaking because they are afraid of making mistakes, lack of practice sessions reduces their confidence, focus is only on writing not speaking abilities, and lack of knowledge and guidance on proper pronunciation.",
    },
    {
      t: "h3",
      text: "How Do Spoken English Classes Help?",
    },
    {
      t: "p",
      text: "At Brain Yoga Classes, our prime focus is always on practical learning not just going by theory or books. Children learn through daily speaking activities, interactive conversations, group activities and plays, role play and real-life situations, and continuous correction and guidance. This helps children improve naturally without taking in pressure.",
    },
    {
      t: "h3",
      text: "What Will Your Child Gain?",
    },
    {
      t: "p",
      text: "After completing the course, children show clear improvement in confidence while speaking, pronunciation and fluency, vocabulary usage, and communication skills in school and daily life. They no longer hesitate to speak in front of others.",
    },
  ],
  art: [
    {
      t: "h3",
      text: "Is art just a hobby or an important skill?",
    },
    {
      t: "p",
      text: "Many people see art as a time pass. But think about this. When a child draws, colours, or creates something, they are thinking, imagining, and expressing. These are skills that help in every subject and in life. Parents searching for art and craft classes for kids usually want their child to learn properly, not just stay busy.",
    },
    {
      t: "h3",
      text: "What is missing in most art classes?",
    },
    {
      t: "p",
      text: "Children are often told: “Draw this” or “Colour like this” they simply copy. They finish. But do they learn how to draw? Not really. At Brain Yoga Classes, we focus on teaching the process, not just the result.",
    },
    {
      t: "h3",
      text: "What do children actually learn?",
    },
    {
      t: "p",
      text: "Children are guided step by step:",
    },
    {
      t: "ul",
      items: [
        "Understanding shapes and structure",
        "Drawing with proportion",
        "Colouring with proper technique",
        "Using different materials",
        "Creating their own ideas",
      ],
    },
    {
      t: "p",
      text: "Let me ask you. If a child understands how to draw, will they need to copy? That is the difference we create.",
    },
    {
      t: "h3",
      text: "Why do children improve better here?",
    },
    {
      t: "p",
      text: "Because we teach basics first, give time for practice, encourage creativity, and guide instead of controlling. This helps children enjoy learning and improve at the same time.",
    },
    {
      t: "p",
      text: "Parents looking for painting classes for kids often prefer structured learning instead of random activities.",
    },
    {
      t: "h3",
      text: "What changes will you notice?",
    },
    {
      t: "ul",
      items: [
        "Better drawing skills",
        "More creative thinking",
        "Improved focus",
        "Interest in learning new things",
      ],
    },
  ],
  personality: [
    {
      t: "h3",
      text: "What do parents really mean when they say “my child should be confident”?",
    },
    {
      t: "p",
      text: "Do they mean speaking on stage? Or something more basic? Most parents are actually talking about everyday situations. Can the child answer properly in class? Can they talk to elders respectfully? Can they express what they feel without hesitation? This is where personality starts showing.",
    },
    {
      t: "p",
      text: "At Brain Yoga Classes, we do not treat personality development as a fancy subject. We focus on daily behaviour, communication, and thinking. Parents searching for personality development classes for kids usually want their child to become more confident in real life, not just in activities.",
    },
    {
      t: "h3",
      text: "So what is actually missing in most children today?",
    },
    {
      t: "p",
      text: "Children are taught subjects every day, but are they taught how to respond when someone asks a question? How to handle a new situation? How to express disagreement politely? Most of the time, the answer is no.",
    },
    {
      t: "p",
      text: "This creates a gap. The child may be intelligent but still feel unsure in social situations. That is why many parents now look for confidence building classes for children that go beyond studies.",
    },
    {
      t: "h3",
      text: "What do we actually do in class?",
    },
    {
      t: "p",
      text: "We do not make children sit and listen. We involve them. Children participate in:",
    },
    {
      t: "ul",
      items: [
        "Real-life situation activities",
        "Group discussions",
        "Speaking and response exercises",
        "Behaviour-based guidance",
      ],
    },
    {
      t: "p",
      text: "Confidence becomes natural when it is practised, not forced.",
    },
    {
      t: "h3",
      text: "What makes our approach different?",
    },
    {
      t: "p",
      text: "Most places focus only on speaking or only on discipline. We combine both. We help children speak clearly, listen properly, think before reacting, and build self-control.",
    },
    {
      t: "p",
      text: "We also understand that every child is different. Some are quiet, some are active, some are unsure. We guide each child based on their behaviour, not with one fixed method.",
    },
    {
      t: "h3",
      text: "What changes will you notice over time?",
    },
    {
      t: "p",
      text: "Parents start noticing the child responds more clearly, behaviour becomes more balanced, confidence improves in school, and the child becomes more aware and responsible.",
    },
  ],
  calligraphy: [
    {
      t: "h3",
      text: "Is calligraphy just neat writing or something deeper?",
    },
    {
      t: "p",
      text: "Many parents think calligraphy is just about writing nicely. But let’s look at it differently. When a child writes with control, focus, and patience, they are not just improving handwriting. They are developing discipline, attention, and creativity at the same time.",
    },
    {
      t: "p",
      text: "Parents searching for calligraphy classes for kids often want something meaningful beyond regular studies. This is where calligraphy becomes useful.",
    },
    {
      t: "h3",
      text: "What is the common mistake in learning calligraphy?",
    },
    {
      t: "p",
      text: "Many places teach multiple styles quickly. Children learn a little of everything but master nothing. At Brain Yoga Classes, we focus on one style at a time. We give enough time for practice before moving ahead.",
    },
    {
      t: "h3",
      text: "What do children actually learn?",
    },
    {
      t: "p",
      text: "Children are trained step by step:",
    },
    {
      t: "ul",
      items: [
        "Proper pen holding",
        "Basic strokes and patterns",
        "Letter formation with consistency",
        "Spacing and alignment",
      ],
    },
    {
      t: "p",
      text: "We do not rush. We make sure the child understands each step.",
    },
    {
      t: "h3",
      text: "Why do children enjoy this class?",
    },
    {
      t: "p",
      text: "Because it feels different. It is calm. It is focused. It is creative. Children are not under pressure to perform. They are guided to improve.",
    },
    {
      t: "h3",
      text: "What changes will you notice?",
    },
    {
      t: "p",
      text: "Over time, children show better control in writing, improved focus and patience, cleaner and more organised work, and interest in creative writing.",
    },
  ],
};
