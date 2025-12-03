import React, { useState } from 'react';
import '../App.css';

// --- Expanded Hardcoded Data ---
const diseaseData = {
    // --- Original Diseases ---
    "diabetes": {
        displayName: "Diabetes",
        symptoms: ["Frequent urination", "Increased thirst and hunger", "Unexplained weight loss", "Fatigue and blurred vision", "Cuts or sores that are slow to heal"],
        dietPlan: ["Focus on whole grains like oats, quinoa, and brown rice.", "Include lean proteins such as chicken, fish, beans, and lentils.", "Eat plenty of non-starchy vegetables: broccoli, spinach, and peppers.", "Choose healthy fats from avocados, nuts, and olive oil.", "Monitor carbohydrate intake carefully."],
        foodsToAvoid: ["Sugary drinks like soda and fruit juice.", "Processed foods and refined carbohydrates (white bread, pasta).", "Sweetened breakfast cereals and pastries.", "Fried foods and those high in saturated or trans fats."],
        precautions: ["Monitor blood sugar levels regularly as advised by your doctor.", "Engage in at least 30 minutes of moderate exercise most days.", "Never skip meals, especially breakfast.", "Stay hydrated by drinking plenty of water.", "Check your feet daily for any cuts, sores, or swelling."],
        whenToSeeDoctor: ["If you experience symptoms of high or low blood sugar (dizziness, confusion).", "For regular check-ups and A1c monitoring.", "If you develop any foot sores or infections.", "Before starting a new diet or exercise program."]
    },
    "hypertension": {
        displayName: "Hypertension (High Blood Pressure)",
        symptoms: ["Often has no symptoms (the 'silent killer').", "In severe cases: headaches, shortness of breath, or nosebleeds.", "Dizziness or flushing.", "Chest pain or irregular heartbeat."],
        dietPlan: ["Follow the DASH (Dietary Approaches to Stop Hypertension) diet.", "Reduce sodium intake by avoiding processed foods and added salt.", "Increase potassium with bananas, potatoes, and spinach.", "Eat a diet rich in fruits, vegetables, and whole grains.", "Choose low-fat dairy products and lean meats."],
        foodsToAvoid: ["High-sodium foods like canned soups, cured meats, and pickles.", "Frozen pizzas and other processed meals.", "Excessive alcohol and caffeine.", "Foods high in saturated fat, such as red meat and full-fat dairy."],
        precautions: ["Regularly monitor your blood pressure at home.", "Take prescribed medications exactly as directed.", "Maintain a healthy weight through diet and exercise.", "Manage stress through relaxation techniques like meditation or yoga.", "Avoid smoking and secondhand smoke."],
        whenToSeeDoctor: ["For regular blood pressure screenings.", "If your blood pressure readings are consistently high.", "If you experience chest pain, severe headache, or shortness of breath.", "To discuss medication side effects."]
    },
    "fever": {
        displayName: "Fever",
        symptoms: ["High body temperature (above 100.4°F or 38°C)", "Sweating, shivering, or chills", "Headache and muscle aches", "Loss of appetite and general weakness"],
        dietPlan: ["Stay well-hydrated with water, broth, and electrolyte drinks.", "Eat light, easily digestible foods like soup, yogurt, and bananas.", "Include Vitamin C-rich fruits like oranges and strawberries.", "Drink herbal teas like ginger or chamomile to soothe."],
        foodsToAvoid: ["Heavy, greasy, and spicy foods.", "Sugary snacks and drinks which can suppress the immune system.", "Alcohol and caffeine, as they can lead to dehydration."],
        precautions: ["Get plenty of rest to allow your body to recover.", "Monitor your temperature regularly.", "Take over-the-counter fever reducers if needed.", "Use a lukewarm compress to help cool your body down."],
        whenToSeeDoctor: ["If a fever is 103°F (39.4°C) or higher.", "If the fever persists for more than three days.", "If it's accompanied by a severe headache, stiff neck, rash, or confusion.", "In young children or infants, consult a doctor sooner."]
    },
    
    // --- Additional Diseases ---
    "commonCold": {
        displayName: "Common Cold",
        symptoms: ["Runny or stuffy nose", "Sore throat", "Cough and congestion", "Sneezing", "Mild body aches or a slight headache"],
        dietPlan: ["Drink plenty of fluids like water, juice, and clear broth to stay hydrated.", "Consume warm liquids, such as chicken soup or tea, to help soothe a sore throat.", "Eat foods rich in Vitamin C like citrus fruits, strawberries, and bell peppers.", "Consider zinc-rich foods like nuts, whole grains, and beans."],
        foodsToAvoid: ["Alcohol, which can cause dehydration.", "Caffeine, which can act as a diuretic.", "Sugary foods and drinks that may suppress the immune system."],
        precautions: ["Wash your hands frequently with soap and water.", "Avoid touching your eyes, nose, and mouth with unwashed hands.", "Get plenty of rest.", "Use a humidifier to add moisture to the air."],
        whenToSeeDoctor: ["If symptoms last more than 10 days.", "If you have a high fever (above 101.3°F or 38.5°C).", "If you experience shortness of breath or severe sinus pain.", "If you are at high risk for complications."]
    },
    "stomachFlu": {
        displayName: "Gastroenteritis (Stomach Flu)",
        symptoms: ["Diarrhea and vomiting", "Nausea and stomach cramps", "Low-grade fever and muscle aches", "Headache"],
        dietPlan: ["Start with small sips of clear liquids (water, electrolyte drinks).", "Gradually introduce the BRAT diet: Bananas, Rice, Applesauce, and Toast.", "Plain crackers, boiled potatoes, and clear broths are also good options.", "Reintroduce your normal diet slowly as you feel better."],
        foodsToAvoid: ["Dairy products, caffeine, and alcohol until recovery is complete.", "Greasy, fatty, spicy, or acidic foods.", "Artificial sweeteners, which can worsen diarrhea."],
        precautions: ["Prioritize hydration to prevent dehydration from vomiting and diarrhea.", "Rest is crucial for recovery.", "Practice good hygiene to prevent spreading the virus.", "Isolate from others as much as possible."],
        whenToSeeDoctor: ["If you show signs of severe dehydration (no urination, dizziness, dry mouth).", "If you have a high fever or bloody diarrhea.", "If vomiting lasts more than two days.", "If you cannot keep any liquids down for 24 hours."]
    },
    "anemia": {
        displayName: "Anemia (Iron Deficiency)",
        symptoms: ["Fatigue and weakness", "Pale skin", "Shortness of breath", "Dizziness or lightheadedness", "Cold hands and feet"],
        dietPlan: ["Eat iron-rich foods: red meat, poultry, fish, beans, and lentils.", "Include dark green leafy vegetables like spinach and kale.", "Consume foods high in Vitamin C (oranges, tomatoes) with iron-rich meals to enhance absorption.", "Fortified cereals, breads, and pastas can also help."],
        foodsToAvoid: ["Drinking tea or coffee with meals, as they can inhibit iron absorption.", "Consuming high-calcium foods or supplements at the same time as iron-rich foods."],
        precautions: ["Take iron supplements only as prescribed by a doctor.", "Cook in cast-iron skillets, which can add iron to your food.", "Get regular blood tests to monitor iron levels if you are at risk."],
        whenToSeeDoctor: ["If you suspect you have symptoms of anemia.", "To get a proper diagnosis and underlying cause identified.", "For guidance on appropriate supplementation and diet changes.", "If you experience severe fatigue or shortness of breath."]
    },
    "arthritis": {
        displayName: "Arthritis",
        symptoms: ["Joint pain, stiffness, and swelling", "Decreased range of motion", "Redness of the skin around a joint", "Symptoms are often worse in the morning"],
        dietPlan: ["Eat an anti-inflammatory diet, rich in fruits, vegetables, and whole grains.", "Include foods high in omega-3 fatty acids, like salmon, mackerel, and walnuts.", "Use olive oil for its healthy, anti-inflammatory fats.", "Spices like turmeric and ginger may have anti-inflammatory properties."],
        foodsToAvoid: ["Processed foods, fried foods, and refined carbohydrates (white bread, sugars).", "Saturated fats found in red meat and full-fat dairy.", "Excessive sugar and salt, which can contribute to inflammation."],
        precautions: ["Engage in low-impact exercise like swimming, walking, or cycling to maintain joint flexibility.", "Maintain a healthy weight to reduce stress on joints, especially knees and hips.", "Balance activity with rest; don't overdo it.", "Use hot or cold therapies to manage pain."],
        whenToSeeDoctor: ["For a proper diagnosis and treatment plan.", "If joint pain is severe or persistent.", "Before starting a new exercise regimen.", "To discuss medication options, from over-the-counter NSAIDs to prescription drugs."]
    }
};

const DiseaseInfo = () => {
    const [selectedDisease, setSelectedDisease] = useState(null);

    const handleDiseaseSelect = (diseaseKey) => {
        setSelectedDisease(diseaseKey);
    };

    const diseaseDetails = selectedDisease ? diseaseData[selectedDisease] : null;

    return (
        <div className="disease-info-container">
            <h2 className="disease-info-title">Health & Diet Guide</h2>
            <p className="disease-info-subtitle">Select a condition to see recommendations. This guide is for informational purposes only.</p>

            <div className="disease-selection-area">
                {Object.keys(diseaseData).map((key) => (
                    <button
                        key={key}
                        className={`disease-button ${selectedDisease === key ? 'active' : ''}`}
                        onClick={() => handleDiseaseSelect(key)}
                    >
                        {diseaseData[key].displayName}
                    </button>
                ))}
            </div>

            {selectedDisease && diseaseDetails ? (
                <div className="details-display-area">
                    <h3 className="details-header">Recommendations for {diseaseDetails.displayName}</h3>
                    
                    <div className="info-card">
                        <h4 className="info-title">Common Symptoms</h4>
                        <ul className="info-list">
                            {diseaseDetails.symptoms.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </div>

                    <div className="info-card">
                        <h4 className="info-title">Diet Plan</h4>
                        <ul className="info-list">
                            {diseaseDetails.dietPlan.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </div>
                    
                    <div className="info-card">
                        <h4 className="info-title">Foods to Avoid</h4>
                        <ul className="info-list">
                            {diseaseDetails.foodsToAvoid.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </div>

                    <div className="info-card">
                        <h4 className="info-title">Precautions</h4>
                        <ul className="info-list">
                            {diseaseDetails.precautions.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </div>

                    <div className="info-card warning">
                        <h4 className="info-title">When to See a Doctor</h4>
                        <ul className="info-list">
                            {diseaseDetails.whenToSeeDoctor.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </div>
                </div>
            ) : (
                <div className="empty-state">
                    <p>Please select a condition to view details.</p>
                </div>
            )}
            
            <div className="disclaimer-box">
                <strong>Disclaimer:</strong> The information provided on this page is for general educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
            </div>
        </div>
    );
};

export default DiseaseInfo;