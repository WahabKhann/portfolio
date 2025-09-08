import { IconType } from 'react-icons';
import { BsGithub, BsInstagram, BsLinkedin } from 'react-icons/bs';
import { FaSteam } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';

interface Social {
  name: string;
  href: string;
  icon: IconType;
}

export const whoIAm: string = "Hi there, I'm Abdul Wahab!";
export const whatIAm: string =
  "I'm an Energatic Front-end Developer and a Computer Scientist ready to learn and grow!";
export const whoIWannaBe: Array<string> = [
  'Graduated in Computer Science',
  'Graduated in Diploma  Information Technology',
  'Studying to become a FullStack Developer',
  'Studying to become a Better Person',
  'Studying to become a Better Professional',
];
export const whoIWannaBeTimes: Array<number> = [1500, 1500, 1500, 5000];

export const socials: Array<Social> = [
  { name: 'github', href: 'https://github.com/WahabKhann', icon: BsGithub },
  {
    name: 'linkedin',
    href: 'https://www.linkedin.com/in/abdul-wahab-khan-32a4a6231/',
    icon: BsLinkedin,
  },
  {
    name: 'instagram',
    href: 'https://www.instagram.com/i.m.wahab/',
    icon: BsInstagram,
  },
  {
    name: 'steam',
    href: 'https://steamcommunity.com/id/TheJodes/',
    icon: FaSteam,
  },
  {
    name: 'email',
    href: 'mailto:abdulwahab.web73@gmail.com?subject=Contact from website&body=Your message',
    icon: FiMail,
  },
];
