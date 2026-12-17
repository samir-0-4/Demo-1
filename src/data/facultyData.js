/**
 * Fictional Faculty Profiles (Illustrative Demo Content)
 * -----------------------------------------------------------------------------
 * Names, portraits, and academic backgrounds below are fictional sample data
 * demonstrating how real faculty bios can be showcased. Do not present as real staff.
 */

import physicsPortrait from '../assets/images/faculty-physics.jpg';
import biologyPortrait from '../assets/images/faculty-biology.jpg';
import mathsPortrait from '../assets/images/faculty-maths.jpg';

export const facultyData = [
  {
    id: 'faculty-arvind',
    name: 'Dr. Arvind Kulkarni',
    initials: 'AK',
    role: 'Academic Lead — Physics (JEE & Class 12)',
    credentials: 'Ph.D. Physics (Illustrative Sample Credential)',
    experience: '14+ Years Sample Teaching Experience',
    image: physicsPortrait,
    imageAlt: 'Illustrative studio portrait representing a senior Physics mentor',
    bio: 'Fictional demo mentor profile specializing in rotational mechanics, electromagnetism, and intuitive visual problem-solving.',
    focusTags: ['Mechanics & Electrodynamics', 'JEE Advanced Drills'],
  },
  {
    id: 'faculty-meenakshi',
    name: 'Prof. Meenakshi Iyer',
    initials: 'MI',
    role: 'Senior Faculty — Biology (NEET & Boards)',
    credentials: 'M.Sc. Biotechnology (Illustrative Sample Credential)',
    experience: '11+ Years Sample Teaching Experience',
    image: biologyPortrait,
    imageAlt: 'Illustrative studio portrait representing a senior Biology educator',
    bio: 'Fictional demo mentor profile focused on NCERT conceptual recall, genetics problem frameworks, and active diagram revision.',
    focusTags: ['NCERT Line-by-Line', 'Human Physiology & Genetics'],
  },
  {
    id: 'faculty-raghavendra',
    name: 'Raghavendra Joshi',
    initials: 'RJ',
    role: 'Lead Mentor — Mathematics (Foundation & JEE)',
    credentials: 'M.Tech. Applied Mathematics (Illustrative Sample Credential)',
    experience: '10+ Years Sample Teaching Experience',
    image: mathsPortrait,
    imageAlt: 'Illustrative studio portrait representing a senior Mathematics educator',
    bio: 'Fictional demo mentor profile dedicated to building algebraic intuition, calculus fluency, and calm exam-hall pacing.',
    focusTags: ['Calculus & Coordinate Geometry', 'Olympiad & Foundation'],
  },
];
