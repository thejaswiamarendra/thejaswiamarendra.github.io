import React from 'react';

import './Socials.css';

const socials = [
    {
        name: 'LinkedIn',
        handle: 'thejaswi-amarendra',
        link: 'https://www.linkedin.com/in/thejaswi-amarendra/',
        icon: (
            <>
                <rect x='3' y='3' width='18' height='18' />
                <path d='M8 11v6M8 7.5v.01M12 17v-6M12 13.5a2.25 2.25 0 0 1 4.5 0V17' />
            </>
        )
    },
    {
        name: 'Instagram',
        handle: 'thejaswipaints',
        link: 'https://www.instagram.com/thejaswipaints/',
        icon: (
            <>
                <rect x='3' y='3' width='18' height='18' rx='5' />
                <circle cx='12' cy='12' r='4' />
                <path d='M17 7v.01' />
            </>
        )
    }
];

const Socials = () => (
    <ul className='socials'>
        {socials.map(({ name, handle, link, icon }) => (
            <li key={name}>
                <a href={link} target='_blank' rel='noopener noreferrer' aria-label={`${name}: ${handle}`} title={name}>
                    <svg viewBox='0 0 24 24' aria-hidden='true'>{icon}</svg>
                    <span className='social-handle'>{handle}</span>
                </a>
            </li>
        ))}
    </ul>
);

export default Socials;
