const fs = require('fs');
let html = fs.readFileSync('tangerino_body.html', 'utf8');

// Replace class= with className=
html = html.replace(/class=/g, 'className=');

// Fix unclosed tags (img, input, hr, br, path, circle, rect, rect, line, polyline, polygon)
html = html.replace(/<img(.*?)>/g, '<img$1 />');
html = html.replace(/<input(.*?)>/g, '<input$1 />');
html = html.replace(/<path(.*?)>/g, '<path$1 />');
html = html.replace(/<rect(.*?)>/g, '<rect$1 />');
html = html.replace(/<circle(.*?)>/g, '<circle$1 />');
html = html.replace(/<svg(.*?)>/g, '<svg$1>');

// Remove SVG styles that might break JSX 'stroke-width' -> strokeWidth etc.
html = html.replace(/stroke-width/g, 'strokeWidth');
html = html.replace(/stroke-linecap/g, 'strokeLinecap');
html = html.replace(/stroke-linejoin/g, 'strokeLinejoin');
html = html.replace(/fill-opacity/g, 'fillOpacity');
html = html.replace(/clip-rule/g, 'clipRule');
html = html.replace(/fill-rule/g, 'fillRule');

// Fix inline styles mapping:  style="display: flex;..."
html = html.replace(/style="([^"]+)"/g, (match, p1) => {
    let keyVals = p1.split(';').filter(s => s.trim()).map(s => {
        let parts = s.split(':');
        if (parts.length < 2) return '';
        let key = parts[0].trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
        let val = parts[1].trim();
        return key + ': "' + val + '"';
    }).filter(s => s).join(', ');
    return 'style={{' + keyVals + '}}';
});

// Avoid duplicate trailing slashes
html = html.replace(/\s*\/\s*\/\s*>/g, ' />');
html = html.replace(/\s*\/\s*>/g, ' />');

// Remove XML namespaces (xmlns) that throw warnings
html = html.replace(/xmlns="[^"]*"/g, '');

const comp = `
import React, { useEffect } from 'react';
import './tangerino_styles.css';

export default function TangerinoCars() {
    useEffect(() => {
        // Load their script logic
        const script = document.createElement('script');
        script.src = '/tangerino_script.js';
        script.async = true;
        document.body.appendChild(script);
        return () => {
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
        }
    }, []);

    return (
        <div id="tangerino-wrapper">
${html}
        </div>
    );
}
`;

fs.writeFileSync('tangerino/src/TangerinoCars.tsx', comp);
console.log('Component created successfully!');
