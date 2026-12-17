import React, { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

import Navbar from '../Navbar/Navbar';
import Socials from '../Socials/Socials';
import { Summary } from '../TileContent/TileContent';
import { mistReveal, mistOpen } from '../../animations';
import './TilePage.css';

const slugOf = (name) => name.toLowerCase().replace(/ /g, '-');

// Everything in a tile made of entries, one after another
const AllEntries = ({ entries }) => entries.map(({ name, detail }) => (
    <div className='detail-block' key={name}>
        <h3>{name}</h3>
        {detail}
    </div>
));

// A one-screen page: a painting behind a set of tiles. Clicking a tile opens its
// detail over the whole page. `lead` is an optional first block that is not a tile.
// Each tile is either { title, summary, detail }, or { title, entries } where every
// entry is a box that opens on its own. A `wide` tile has its boxes side by side.
// What is open is part of the address (such as /work/education/iim-bangalore),
// so the browser's back button closes it.
const TilePage = ({ bgImage, path, lead, tiles }) => {
    const { tile: tileSlug, entry: entrySlug } = useParams();
    const navigate = useNavigate();
    const { state } = useLocation();
    const closeRef = useRef(null);
    const lastOpened = useRef(null);
    const openTile = tiles.find((tile) => slugOf(tile.title) === tileSlug);
    const openEntry = openTile?.entries?.find((entry) => slugOf(entry.name) === entrySlug);
    const openTitle = openEntry?.name ?? openTile?.title;

    // Step back if the tile was opened from this page, so that Back does not reopen it
    const close = useCallback(() => {
        if (state?.openedFromTiles) {
            navigate(-1);
        } else {
            navigate(path, { replace: true });
        }
    }, [navigate, path, state]);

    useEffect(() => {
        if (!openTitle) {
            // Return keyboard focus to the tile that was just closed
            lastOpened.current?.focus();
        } else {
            closeRef.current?.focus();
        }
    }, [openTitle]);

    useEffect(() => {
        if (!openTitle) {
            return undefined;
        }
        const closeOnEscape = (event) => event.key === 'Escape' && close();
        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [openTitle, close]);

    const open = (event, ...names) => {
        event.stopPropagation(); // A box opens only itself, not the tile around it
        lastOpened.current = event.currentTarget.querySelector('button');
        navigate([path, ...names.map(slugOf)].join('/'), { state: { openedFromTiles: true } });
    };

    return (
        <div className='page' style={{ backgroundImage: `url(${bgImage.src})` }}>
            <Navbar />
            <main className='page-main'>
                <div className={`tiles ${lead ? 'tiles-with-lead' : ''} ${openTile ? 'tiles-hidden' : ''}`}>
                    {lead && <motion.div className='tiles-lead' {...mistReveal}>{lead}</motion.div>}
                    {tiles.map((tile) => (
                        <motion.section className={`tile ${tile.wide ? 'tile-wide' : ''}`} key={tile.title} onClick={(event) => open(event, tile.title)} {...mistReveal}>
                            <h2>
                                <button type='button'>{tile.title}</button>
                            </h2>
                            {tile.entries
                                ? <Summary items={tile.entries} onOpen={(event, entry) => open(event, tile.title, entry.name)} />
                                : tile.summary}
                        </motion.section>
                    ))}
                </div>
                {openTile && (
                    <motion.section className='panel' aria-label={openTitle} {...mistOpen}>
                        <header className='panel-header'>
                            <h2>{openTitle}</h2>
                            <button type='button' ref={closeRef} aria-label='Close' onClick={close}>&times;</button>
                        </header>
                        <div className='panel-body'>
                            {openEntry && <div className='detail-block'>{openEntry.detail}</div>}
                            {!openEntry && (openTile.entries ? <AllEntries entries={openTile.entries} /> : openTile.detail)}
                        </div>
                    </motion.section>
                )}
            </main>
            <footer className='page-footer'>
                <Socials />
                <p className='attribution'>
                    <em>{bgImage.title}</em><br />{' '}{bgImage.artist}, {bgImage.year}
                </p>
            </footer>
        </div>
    );
};

export default TilePage;
