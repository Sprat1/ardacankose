import React, { useState, useEffect } from 'react';

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+={}[];:<>/?";

const EncryptedText = ({
    text,
    revealDelayMs = 150,
    flipDelayMs = 50,
    charset = CHARACTERS,
    className = "",
    encryptedClassName = "opacity-50",
    revealedClassName = ""
}) => {
    const [displayText, setDisplayText] = useState("");
    const [revealedLength, setRevealedLength] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRevealedLength((prev) => {
                if (prev >= text.length) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + 1;
            });
        }, revealDelayMs);

        return () => clearInterval(interval);
    }, [text, revealDelayMs]);

    useEffect(() => {
        if (revealedLength >= text.length) {
            return undefined;
        }

        const interval = setInterval(() => {
            let currentText = "";
            for (let i = 0; i < text.length; i++) {
                if (i < revealedLength) {
                    currentText += text[i];
                } else if (text[i] === ' ') {
                    currentText += ' ';
                } else {
                    currentText += charset[Math.floor(Math.random() * charset.length)];
                }
            }
            setDisplayText(currentText);
        }, flipDelayMs);

        return () => clearInterval(interval);
    }, [text, revealedLength, flipDelayMs, charset]);

    const renderedText = revealedLength >= text.length ? text : displayText;

    return (
        <span className={className} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            <span className={revealedClassName}>{renderedText.slice(0, revealedLength)}</span>
            <span className={encryptedClassName}>{renderedText.slice(revealedLength)}</span>
        </span>
    );
};

export default EncryptedText;
