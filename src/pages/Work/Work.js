import React from 'react';

import { Heading, Polaroid, TilePage } from '../../components';
import graduationImage from '../../assets/graduation.webp';
import './Work.css';

const tagline = [
    'MBA at IIM Bangalore',
    'Ex-Software Engineer at Arista Networks',
    'B.Tech in CSE from PES University'
];

const companies = {
    "Arista Networks": [
        {
            'title': 'Software Engineer - Professional Services',
            'desc': 'Designed and developed resilient solutions to complex requirements in a quick delivery focused client facing team. As part of a customer migration effort, involved in the development of an end to end automated network migration tool enabling smooth transition to Arista network switches and devices.',
            'duration': 'May 2025 - May 2026',
            'skills': ['REST APIs', 'FastAPI', 'Relational Databases', 'Docker']
        },
        {
            'title': 'Software Engineer - CloudVision',
            'desc': 'Part of a team that developed MSS, which is an advanced east-west firewall designed to enhance data center security and traffic management. As part of this team, I leveraged stream processing frameworks, to develop features that were utilized by numerous downstream applications, ensuring real-time data flow and seamless integration. Also worked closely with network switches to debug and test features, including setting up configurations and topologies to simulate traffic flows between applications. This was critical for developing a feature that recommends firewall policies to users based on traffic observed on the switch.',
            'duration': 'July 2024 - April 2025',
            'skills': ['GoLang', 'gRPC', 'GNMI', 'REST APIs', 'Docker']
        },
        {
            'title': 'Software Engineer Intern',
            'desc': 'Part of a team that developed MSS, which is an advanced east-west firewall designed to enhance data center security and traffic management. As part of this team, I developed an end-to-end feature that polled third-party data sources like ServiceNow and Infoblox in order to fetch, process and publish data to the database.',
            'duration': 'January 2024 - June 2024',
            'skills': ['GoLang', 'gRPC', 'GNMI', 'REST APIs', 'Docker']
        }
    ],
    "CCBD": [
        {
            'title': 'Summer Research Intern',
            'desc': 'Worked under Dr. Prafullatha Auradkar as a Research Intern. Extensively researched methods to make the Robot Operating System(ROS), scalable, fault tolerant and reliable by leveraging these features offered by Apache Kafka',
            'duration': 'June 2023 - November 2023',
            'skills': ['Python', 'Apache Kafka', 'ROS', 'Docker']
        }
    ]
}

const education = {
    'IIM Bangalore': [
        {
            'degree': 'Master of Business Administration',
            'duration': 'Jun 2026 - Present',
            'grade': '3.56 CGPA (as of Term 1)',
            'relevantCourses': ['Decision Sciences 1 and 2', 'Corporate Finance', 'Competition and Strategy', 'Marketing Management', 'Managerial Economics'],
            'positionsOfResponsibility': [
                {
                    'position': 'Class Representative'
                }
            ]
        }
    ],
    'PES University': [
        {
            'degree': 'Bachelor of Technology',
            'image': graduationImage,
            'duration': 'Dec 2020 - Jun 2024',
            'grade': '9.35 CGPA',
            'relevantCourses': ['Data Structures and Algorithms', 'Operating Systems', 'Database Management Systems', 'Computer Networks', 'Cloud Computing', 'Graph Theory'],
            'positionsOfResponsibility': [
                {
                    'position': 'Teaching Assistant - AI and ML for CyberSecurity',
                    'teacher': 'Dr. Preet Kanwal',
                    'desc': 'Assisted in design and development of the course from the ground up, including syllabus design, resource curation, and creation of assignments and lecture materials.',
                    'duration': 'July 2023 - January 2024',
                },
                {
                    'position': 'Teaching Assistant - DBMS',
                    'teacher': 'Dr. Prafullatha Auradkar',
                    'desc': 'Assisted in creation and grading of assignments.',
                    'duration': 'July 2023 - November 2023',
                },
                {
                    'position': 'Secretary - IEEE Computer Society',
                    'desc': 'Present on the founding team of the club and assigned the role of Secretary the following year. Involved in organizing inter-university hackathons and guiding summer research interns.',
                    'duration': 'January 2022 - April 2023',
                },
                {
                    'position': 'Member - PES Debating Society',
                    'desc': 'Curated content for the PES DebSoc instagram page, designed creatives for all the events hosted by the Society. As a member, participated in numerous university level debate tournaments across India including IITB, Christ University, NALSAR etc.',
                    'duration': 'April 2021 - July 2024',
                }
            ]
        }
    ]
}

const publications = {
    'ROS-Kafka Gateway': {
        'title': 'ROS-Kafka Gateway for Scalable, Remote and Cross-Platform Robotic System Communication',
        'abstract': 'This paper proposes a method aimed at integrating Robot Operating System (ROS) with Apache Kafka, a distributed event streaming platform, to harness the features of Kafka like scalability, fault tolerance, reliability.',
        'publicationDate': '6th November, 2023',
        'conference': '2023 IEEE International Conference on Cloud Computing in Emerging Markets (CCEM)',
        'guide': 'Dr. Prafullatha Auradkar',
        'skills': ['ROS', 'Apache Kafka', 'Distributed Systems', 'Performance Analytics'],
        'link': 'https://ieeexplore.ieee.org/document/10706555'
    },
    'Simulated Legged Locomotion': {
        'title': 'Mitigating the Trade-Off Between Robustness, Optimality and Sample Efficiency in Simulated Legged Locomotion',
        'abstract': 'This paper aims to minimise the trade-off between two attributes in reinforcement learning in the context of training legged robots in simulation, namely, robustness and sample efficiency.',
        'publicationDate': '6th July, 2024',
        'conference': '2024 8th International Conference on Robotics and Automation Sciences (ICRAS)',
        'guide': 'T S Chandar',
        'skills': ['Reinforcement Learning', 'Legged Robotics', 'Simulation'],
        'link': 'https://ieeexplore.ieee.org/document/10654466'
    }
}

// Nested `branches` lists are drawn as a tree, with lines joining each item to its parent
const Roles = ({ works }) => (
    <ul className='branches'>
        {works.map((work) => (
            <li key={work.title}>
                <Heading level='h4' text={work.title} duration={work.duration} />
                <ul className='branches'>
                    <li><p>{work.desc}</p></li>
                    <li><p><strong>Skills:</strong> {work.skills.join(', ')}</p></li>
                </ul>
            </li>
        ))}
    </ul>
);

const Degrees = ({ degrees }) => (
    <ul className='branches'>
        {degrees.map((edu) => (
            <li key={edu.degree}>
                <Heading level='h4' text={edu.degree} duration={edu.duration} />
                <ul className='branches'>
                    <li><p><strong>Grade:</strong> {edu.grade}</p></li>
                    <li><p><strong>Relevant Courses:</strong> {edu.relevantCourses.join(', ')}</p></li>
                    <li>
                        <h5>Positions of Responsibility</h5>
                        <ul className='branches'>
                            {edu.positionsOfResponsibility.map((pos) => (
                                <li key={pos.position}>
                                    <Heading level='h6' text={pos.position} duration={pos.duration} />
                                    {pos.teacher && <p className='responsibility-teacher'>Under: {pos.teacher}</p>}
                                    {pos.desc && <p>{pos.desc}</p>}
                                </li>
                            ))}
                        </ul>
                    </li>
                </ul>
                {edu.image && <img className='graduation-image' src={edu.image} alt='Graduation' />}
            </li>
        ))}
    </ul>
);

const Paper = ({ paper }) => (
    <ul className='branches'>
        <li>
            <Heading level='h4' text={paper.title} duration={paper.publicationDate} />
            <ul className='branches'>
                <li><p><strong>Abstract:</strong> {paper.abstract}</p></li>
                <li><p><strong>Conference:</strong> {paper.conference}</p></li>
                <li><p><strong>Guide:</strong> {paper.guide}</p></li>
                <li><p><strong>Skills:</strong> {paper.skills.join(', ')}</p></li>
                <li><p><a className='paper-link' href={paper.link} target='_blank' rel='noopener noreferrer'>Read on IEEE Xplore</a></p></li>
            </ul>
        </li>
    </ul>
);

// Each entry is a white box on its tile, showing the key facts. Clicking it opens its detail.
const tiles = [
    {
        title: 'Experience',
        entries: [
            { name: 'Arista Networks', role: 'Software Engineer', duration: 'Jan 2024 - May 2026' },
            { name: 'CCBD', role: 'Summer Research Intern', duration: 'Jun 2023 - Nov 2023' }
        ].map((entry) => ({ ...entry, detail: <Roles works={companies[entry.name]} /> }))
    },
    {
        title: 'Education',
        entries: [
            { name: 'IIM Bangalore', role: 'MBA, 3.56 CGPA (Term 1)', duration: 'Jun 2026 - Present' },
            { name: 'PES University', role: 'B.Tech in CSE, 9.35 CGPA', duration: 'Dec 2020 - Jun 2024' }
        ].map((entry) => ({ ...entry, detail: <Degrees degrees={education[entry.name]} /> }))
    },
    {
        title: 'Publications',
        wide: true,
        entries: [
            { name: 'ROS-Kafka Gateway', role: 'IEEE CCEM', duration: 'Nov 2023' },
            { name: 'Simulated Legged Locomotion', role: 'ICRAS', duration: 'Jul 2024' }
        ].map((entry) => ({ ...entry, detail: <Paper paper={publications[entry.name]} /> }))
    }
];

const Work = ({ bgImage }) => (
    <TilePage
        bgImage={bgImage}
        path='/work'
        lead={<Polaroid name='Thejaswi Amarendra' lines={tagline} />}
        tiles={tiles}
    />
);

export default Work;
