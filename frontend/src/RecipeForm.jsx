import React, { useState } from 'react';

function RecipeForm() {
    const [recipe, setRecipe] = useState('');
    const [boostType, setBoostType] = useState('protein');
    const [result, setResult] = useState('');
    const [name, setName] = useState('');

    const handleSubmit = async () => {
        const res = await fetch('http://localhost:5000/suggest', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ recipe, boostType: boostType }),
        });
        const data = await res.json();
        setResult(data.boosted);
        setName(data.name);
    };

    // Function to format text with bullet points
    const formatText = (text) => {
        if (!text) return '';

        // Split by lines and process each line
        return text.split('\n').map((line, index) => {
            const trimmedLine = line.trim();

            // Skip empty lines
            if (!trimmedLine) return null;

            // Handle section headers (INGREDIENTS:, INSTRUCTIONS:, etc.)
            if (trimmedLine.endsWith(':') && trimmedLine.toUpperCase() === trimmedLine) {
                return (
                    <h4 key={index} style={{
                        marginTop: '1rem',
                        marginBottom: '0.5rem',
                        color: '#2c5530',
                        fontWeight: 'bold'
                    }}>
                        {trimmedLine}
                    </h4>
                );
            }

            // Handle bullet points (lines starting with • or -)
            if (trimmedLine.startsWith('•') || trimmedLine.startsWith('-')) {
                return (
                    <li key={index} style={{
                        marginBottom: '0.3rem',
                        listStyleType: 'none'
                    }}>
                        {trimmedLine}
                    </li>
                );
            }

            // Handle regular text
            if (trimmedLine.length > 0) {
                return (
                    <p key={index} style={{ marginBottom: '0.5rem' }}>
                        {trimmedLine}
                    </p>
                );
            }

            return null;
        }).filter(Boolean); // Remove null entries
    };

    return (
        <div>
            <h1>RecipeC</h1>
            <h5>AI-Powered Nutrition, Tailored for Indian Kitchens.</h5>
            <textarea
                rows="6"
                value={recipe}
                onChange={(e) => setRecipe(e.target.value)}
                placeholder="Enter a recipe"
                style={{ width: '100%', padding: '7px', marginTop: '1rem' }}
            />

            <select
                value={boostType}
                onChange={(e) => setBoostType(e.target.value)}
                style={{ width: '100%', padding: '7px', marginTop: '1rem' }}
            >
                <option value="protein">High Protein</option>
                <option value="fiber">High Fiber</option>
                <option value="iron">Iron Boost</option>
                <option value="calcium">Calcium Boost</option>
                <option value="Vitamin C">Vitamin C</option>
                <option value="vitamin A">Vitamin A</option>
                <option value="Omega-3">Omega-3</option>
                <option value="Magnesium">Magnesium rich</option>
                <option value="anti-oxidants">anti-oxidants</option>
                <option value="energy-rich">energy-rich</option>
                <option value="diabetic friendly">Diabetic Friendly</option>
                <option value="best for Immunity">Best for Immunity</option>
                <option value="low fat">Low Fat</option>
                <option value="low carb">low carb content</option>
            </select>

            <br />
            <br />
            <button
                onClick={handleSubmit}
                style={{
                    marginTop: '1rem',
                    padding: '0.5rem 1rem',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                }}
            >
                Suggest Healthier Version
            </button>

            {result && (
                <div style={{
                    marginTop: '1rem',
                    backgroundColor: '#e8f5e8',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    border: '2px solid #4CAF50'
                }}>
                    {/* Recipe Name as Title */}
                    <h2 style={{
                        color: '#2c5530',
                        fontFamily: 'Georgia, serif',
                        fontSize: '1.8rem',
                        marginBottom: '1rem',
                        textAlign: 'center',
                        borderBottom: '2px solid #4CAF50',
                        paddingBottom: '0.5rem'
                    }}>
                        {name}
                    </h2>

                    {/* Formatted Recipe Content */}
                    <div style={{
                        lineHeight: '1.6',
                        fontSize: '1rem',
                        color: 'black',
                    }}>
                        {formatText(result)}
                    </div>
                </div>
            )}
        </div>
    );
}

export default RecipeForm;