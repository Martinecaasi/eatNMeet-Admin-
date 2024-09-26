import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons';
import '../styles/footer.css';

export default function Footer() {
    const colors = ['#FBD66B', '#8B9FE8', '#F98E1A', '#F598B6', '#F84D89', '#1DC8C0'];

    const [randomColor, setRandomColor] = useState('');

    useEffect(() => {
        const color = colors[Math.floor(Math.random() * colors.length)];
        setRandomColor(color);
    }, []);

    return (
        <footer>
            <div>
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ color: randomColor }}>
                    <FontAwesomeIcon icon={faFacebookF} />
                </a>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ color: randomColor }}>
                    <FontAwesomeIcon icon={faInstagram} />
                </a>
                <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" style={{ color: randomColor }}>
                    <FontAwesomeIcon icon={faTwitter} />
                </a>
            </div>
            <p style={{ color: randomColor }}>© 2024 EatnMeet All rights reserved.</p>
        </footer>
    );
}
