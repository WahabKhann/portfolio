interface LifeTimeProps {
  title: string;
  description: string;
  year: number;
}

export const getYears = () => {
  const years = lifetime.map((time) => time.year).sort((a, b) => a - b);
  return years.filter((year, i) => years.indexOf(year) === i);
};

export const lifetime: Array<LifeTimeProps> = [
  {
    year: 2003,
    title: 'Birth',
    description:
      'Came to this world on 17th December 2003 in a town of Abbottabad named NawanShehr, Kpk, Pakistan.',
  },
  {
    year: 2016,
    title: 'High school',
    description:
      'I started my high school with Computer-Science as main subject. Build core concepts in programming, algorithms, and problem-solving.',
  },
  {
    year: 2017,
    title: 'Started programming',
    description: `My coding journey started with C and C++ programming, and it was very exciting at first when I write a piece of code and wait to see some thing intrusting happen which kept me motivated to learn more.`,
  },
  {
    year: 2018,
    title: 'Graduated',
    description:
      'I got graduated from high school with good grades in Computer-Science as major subject. ',
  },
  {
    year: 2019,
    title: 'College',
    description: `After high school I had to choose Pre-Engineering or Pre-Medical, and I chose Pre-Engineering.`,
  },
  {
    year: 2020,
    title: 'Deploma of Information Technology',
    description: `While studying in college I also completed a diploma in Information Technology(DIT) , which provided me with a solid foundation
      in programming and computer systems, web development, enhancing my technical skills and knowledge.`,
  },
  {
    year: 2021,
    title: 'Started University',
    description: `I started my Computer Science graduation at Aust (Abbottabad university of Science and technology),
    a university in Kpk Abbottabad, Pakistan. This marked the beginning of my formal education in computer science and technology.`,
  },
  {
    year: 2022,
    title: 'Frontend  Developer',
    description: ` Acompained my team in building responsive, intuitive web apps with React, JavaScript, HTML5, and CSS3.
    Translated UI/UX designs into high-performance, pixel-perfect interfaces..`,
  },
  {
    year: 2023,
    title: 'Juinor Backtend Developer',
    description: `Held partof a  backend team in building and deploying scalable systems.
    Developed RESTful APIs with Express, MongoDB, Mongoose, and Postman; optimized DB queries for performance.`,
  },
  {
    year: 2024,
    title: 'Backtend Developer',
    description: `Managed end-to-end data pipeline: ingestion, cleaning, validation, and delivery. Built custom backends for web scraping, extraction, and transformation. Implemented RESTful APIs with Node.js, Express, and MongoDB to serve processed data to frontend applications.`,
  },
  {
    year: 2025,
    title: 'Graduation',
    description: ` I've graduated with a degree in Computer Science, solidifying my foundation in the tech industry. This milestone marks the culmination of years of study and practical experience, preparing me for a successful career in technology.`,
  },
  {
    year: 2026,
    title: 'After Graduation',
    description: ` Planning to pursue a career in software development, focusing on backend technologies and data engineering. Eager to apply my skills in real-world projects and contribute to innovative tech solutions.`,
  },
];
