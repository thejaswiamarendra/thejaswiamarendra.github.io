import React from 'react';

import './Polaroid.css';

// Picks up src/assets/photo.jpg (or .jpeg / .png / .webp) when it exists, and
// shows a placeholder when it does not.
const photos = require.context('../../assets', false, /^\.\/photo\.(jpe?g|png|webp)$/i);
const [photoFile] = photos.keys();
const photo = photoFile && photos(photoFile);

const Polaroid = ({ name, lines }) => (
    <div className='polaroid-stack'>
        {/* Blank Polaroids peeking out from behind */}
        <span className='polaroid-blank' />
        <span className='polaroid-blank' />
        <span className='polaroid-blank' />
        <div className='polaroid'>
            {photo
                ? <img className='polaroid-photo' src={photo} alt={name} />
                : <div className='polaroid-photo polaroid-placeholder'>Your photo here</div>}
            <div className='polaroid-caption'>
                <h1>{name}</h1>
                {lines.map((line) => <p key={line}>{line}</p>)}
            </div>
        </div>
    </div>
);

export default Polaroid;
