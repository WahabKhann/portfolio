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
    title: 'I was born',
    description: 'On December 17th around 7 am I came into the world.',
  },
  {
    year: 2016,
    title: 'High school',
    description: 'I started my high school with Computer-Science as main subject.',
  },
  {
    year: 2017,
    title: 'Started programming',
    description: `My coding journey started with C programming, and it was at that moment that I found exactly what I love to do,
      what makes me happy and makes me feel free.`,
  },
  {
    year: 2018,
    title: 'Graduated',
    description: 'I got graduated at high school with good grades in Computer-Science subject.',
  },
  {
    year: 2019,
    title: 'College',
    description: `After high school I had to choose Pre-Engineering or Pre-Medical, and I chose Pre-Engineering.`,
  },
  {
    year: 2020,
    title: 'Deploma of Information Technology',
    description: `I completed a diploma in Information Technology, which provided me with a solid foundation
      in programming and computer science fundamentals.`,
  },
  {
    year: 2021,
    title: 'Started University',
    description: `I started my Computer Science graduation at Aust (Abbottabad university of Science and technology),
    a university in Kpk Abbottabad, Pakistan.`,
  },
  {
    year: 2022,
    title: 'Frontend  Developer',
    description: `Led frontend team in building responsive, intuitive web apps with React, JavaScript, HTML5, and CSS3.
    Translated UI/UX designs into high-performance, pixel-perfect interfaces..`,
  },
  {
    year: 2023,
    title: 'Juinor Backtend Developer',
    description: `Led backend team in building and deploying scalable systems.
    Developed RESTful APIs with Express, MongoDB, Mongoose, and Postman; optimized DB queries for performance.`,
  },
  {
    year: 2024,
    title: 'Backtend Developer',
    description: `Managed end-to-end data pipeline: ingestion, cleaning, validation, and delivery. Built custom backends for web scraping, extraction, and transformation.`,
  },
  {
    year: 2025,
    title: 'Computer Science Graduation',
    description: `Then, I've graduated with a degree in Computer Science, solidifying my foundation in the tech industry.`,
  },
];
