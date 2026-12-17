import React from 'react';

import './TileContent.css';

// The white boxes on a closed tile: each item is { name, role, duration }
export const Summary = ({ items, onOpen }) => (
    <ul className='summary'>
        {items.map((item) => (
            <li className='lift' key={item.name} onClick={(event) => onOpen(event, item)}>
                <h3><button type='button'>{item.name}</button></h3>
                <p className='summary-duration'>{item.duration}</p>
                <p className='summary-role'>{item.role}</p>
            </li>
        ))}
    </ul>
);

// A heading with its dates on the right
export const Heading = ({ level: Level, text, duration }) => (
    <div className='detail-header'>
        <Level>{text}</Level>
        {duration && <p className='detail-duration'>{duration}</p>}
    </div>
);
