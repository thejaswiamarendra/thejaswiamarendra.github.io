import React from 'react';

import { TilePage } from '../../components';
import './Personal.css';

// Every picture in src/assets/art and src/assets/books becomes a Polaroid, in file
// name order. The file name is the caption, without any number in front:
// "1 Monsoon Evening.jpg" shows as "Monsoon Evening".
const toPolaroids = (files) => files.keys()
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => ({
        src: files(file),
        title: file.replace(/^\.\//, '').replace(/\.\w+$/, '').replace(/^\d+[\s._-]+/, '')
    }));

// Art file names also carry the medium, after a dash: "1 Cowboy - Oil Painting.webp"
const paintings = toPolaroids(require.context('../../assets/art', false, /\.(jpe?g|png|webp)$/i))
    .map(({ src, title: name }) => {
        const [title, medium] = name.split(' - ');
        return { src, title, medium };
    });

// Authors by book title. Titles must match the file names in src/assets/books.
const authors = {
    'One Hundred Years of Solitude': 'Gabriel García Márquez',
    'Disgrace': 'J. M. Coetzee',
    'White Nights': 'Fyodor Dostoevsky',
    'The Dutch House': 'Ann Patchett',
    'Nausea': 'Jean-Paul Sartre'
};
const topBooks = toPolaroids(require.context('../../assets/books', false, /\.(jpe?g|png|webp)$/i))
    .map((book) => ({ ...book, author: authors[book.title] }));

// Shown while the art folder is empty
const placeholders = [1, 2, 3, 4, 5, 6].map((n) => ({ title: `Painting ${n}` }));
const art = paintings.length ? paintings : placeholders;

const readingNow = [
    { title: 'Life and Times of Michael K', author: 'J. M. Coetzee' },
    { title: 'The Master and Margarita', author: 'Mikhail Bulgakov' }
];

// On phones, pictures that are not upright get a row to themselves
const markWide = ({ target }) => {
    target.parentElement.classList.toggle('mini-wide', target.naturalWidth >= target.naturalHeight);
};

const Photo = ({ src, title }) => (
    src
        ? <img className='mini-photo' src={src} alt={title} onLoad={markWide} />
        : <div className='mini-photo' />
);

// `kind` is 'art' (each Polaroid takes the shape of its painting) or 'books' (all cover-shaped)
const Gallery = ({ kind, items }) => (
    <div className={`gallery gallery-${kind}`}>
        {items.map((item) => (
            <figure className='mini-polaroid lift' key={item.title}>
                <Photo {...item} />
                <figcaption>
                    {item.title}
                    {(item.author || item.medium) && <span className='author'>{item.author || item.medium}</span>}
                </figcaption>
            </figure>
        ))}
    </div>
);

// Small captionless version for the closed tile
const Preview = ({ kind, items }) => (
    <div className={`preview gallery-${kind}`}>
        {items.map((item) => (
            <div className='mini-polaroid lift' key={item.title}><Photo {...item} /></div>
        ))}
    </div>
);

const BooksDetail = () => (
    <>
        <div className='detail-block'>
            <h3>My Top 5</h3>
            <Gallery kind='books' items={topBooks} />
        </div>
        <div className='detail-block'>
            <h3>Reading Now</h3>
            <ul className='branches'>
                {readingNow.map(({ title, author }) => (
                    <li key={title}><p>{title}</p><p className='author'>{author}</p></li>
                ))}
            </ul>
        </div>
    </>
);

const BooksSummary = () => (
    <>
        <Preview kind='books' items={topBooks} />
        <p className='preview-authors'>{topBooks.map(({ author }) => author).filter(Boolean).join(', ')}</p>
    </>
);

const tiles = [
    { title: 'Art', summary: <Preview kind='art' items={art.slice(0, 4)} />, detail: <Gallery kind='art' items={art} /> },
    { title: 'Books', summary: <BooksSummary />, detail: <BooksDetail /> }
];

const Personal = ({ bgImage }) => <TilePage bgImage={bgImage} path='/personal' tiles={tiles} />;

export default Personal;
