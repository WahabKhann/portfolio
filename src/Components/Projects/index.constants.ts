import quotes from './assets/quotes.png';
import news from './assets/news.png';
import calender from './assets/calender.png';
import portfolio from './assets/portfolio.png';
import weather from './assets/weather.png';

interface ProjectType {
  main: string;
  minor: string;
  link: string;
  repo: string;
  name: string;
  description?: string;
}

export const projects: Array<ProjectType> = [
  {
    name: 'Quotes App',
    link: 'https://quotes-applications.netlify.app/',
    repo: 'https://github.com/WahabKhann/quote-app',
    main: quotes,
    minor: quotes,
    description: 'React app to Genrate random Quotes.',
  },
  {
    name: 'portfolio',
    link: 'https://portfolio-wahabweb.netlify.app/',
    repo: 'https://github.com/Mohiz20/wahab-portfolio',
    main: portfolio,
    minor: portfolio,
    description: 'React parallax app to show my portfolio. (This one)',
  },
  {
    name: 'News App',
    link: 'https://news-app-wahab.netlify.app/',
    repo: 'https://github.com/WahabKhann/News-App',
    main: news,
    minor: news,
    description: 'React App of News of different categories.',
  },
  {
    name: 'Calender App',
    link: 'https://calendar-app-wahab.netlify.app/',
    repo: 'https://github.com/WahabKhann/Calendar-App',
    main: calender,
    minor: calender,
    description: 'React app for calender and adding events.',
  },
  {
    name: 'Weather App',
    link: 'https://live-weather-app-wahab.netlify.app/',
    repo: 'https://github.com/WahabKhann/Live-Weather-App',
    main: weather,
    minor: weather,
    description: 'React app to show weather and some stats.',
  },
];
