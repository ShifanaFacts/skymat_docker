'use client'
import { useState } from 'react';
import Image from 'next/image';
import styles from '../styles.css';


const CarImagePage = () => {
    const [color, setColor] = useState('red');

    const handleColorChange = (newColor) => {
        setColor(newColor);
    };

    return (
        <div className="car-container" style={{padding:"40px"}}>
            <Image
                id="car-image"
                src={`/car-image/${color}.webp`}
                alt="Car"
                width={600}
                height={400}
                className="car-image"
            />
            <div className="color-options">
                <button
                    onClick={() => handleColorChange('red')}
                    className="color-button"
                    style={{ backgroundColor: 'red' }}
                />
                <button
                    onClick={() => handleColorChange('yellow')}
                    className="color-button"
                    style={{ backgroundColor: 'yellow' }}
                />
                <button
                    onClick={() => handleColorChange('black')}
                    className="color-button"
                    style={{ backgroundColor: 'black' }}
                />
                <button
                    onClick={() => handleColorChange('white')}
                    className="color-button"
                    style={{ backgroundColor: 'white' }}
                />
            </div>
        </div>
    );
};

export default CarImagePage;
