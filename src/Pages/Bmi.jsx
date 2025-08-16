import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';

function Bmi() {

  const [bmi, setBmi] = useState()
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [msg, setMsg] = useState('')
  const [tips, setTips] = useState('')

  const getheight = (event) => setHeight(event.target.value)
  const getweight = (event) => setWeight(event.target.value)

  const handleBmi = () => {
    if (!height || !weight) {
      setMsg("⚠️ Please enter both height and weight");
      setTips("")
      return;
    }

    let result = (weight / (height * height)).toFixed(1); 
    setBmi(result);

    let message = "";
    let suggestions = "";

    if (result < 18.5) {
      message = `Your BMI : ${result} (Underweight) 🧍‍♂️`;
      suggestions = `💡 Suggestions:
      🥦 Eat more nutritious, calorie-rich foods.
      🥛 Include protein shakes, nuts, and dairy.
      🛌 Take enough rest and avoid stress.`;
    } 
    else if (result >= 18.5 && result < 24.9) {
      message = `Your BMI : ${result} (Normal Weight) ✅`;
      suggestions = `💡 Suggestions:
      🥗 Maintain a balanced diet.
      🏃‍♂️ Continue regular exercise.
      😴 Get enough sleep and stay hydrated.`; 
    } 
    else if (result >= 25 && result < 29.9) {
      message = `Your BMI : ${result} (Overweight) ⚠️`;
      suggestions = `💡 Suggestions:
      🥗 Focus on portion control.
      🚴 Engage in at least 30 min of physical activity daily.
      🚰 Reduce sugary drinks & junk food.`; 
    }
    else if (result >= 30) {
      message = `Your BMI : ${result} (Obese) 🚨`;
      suggestions = `💡 Suggestions:
      🥦 Follow a calorie-deficit diet (consult a nutritionist).
      🚶 Start with low-impact exercises (walking, swimming).
      🧘 Manage stress & improve sleep.
      🩺 Regularly check with a healthcare provider.`; 
    } 
    else {
      message = `⚠️ Invalid input, please check`;
      suggestions = "";
    }

    setMsg(message);
    setTips(suggestions);
  }

  return (
    <div 
      className='row min-vh-100 d-flex justify-content-center' 
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1554284126-aa88f22d8b74')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className='col-10 col-md-6 col-lg-5'>
        <div className="text-center align-items-center bg-light p-4 rounded shadow border mt-4">
          <h2>BMI Calculator</h2>
          <p><i>"Stay Informed. Stay Healthy!"</i></p>
          <form onSubmit={(e)=>e.preventDefault()}>
             <label>Enter Your Height : </label>
             <input 
               className='ms-1'
               type="number" 
               step="0.01"
               onChange={getheight} 
               placeholder='(in meters)' 
             /> 
             <br /><br />
             <label>Enter Your Weight : </label>
             <input  
               className='ms-1'
               type="number" 
               step="0.1"
               onChange={getweight} 
               placeholder='(in kg)' 
             /> 
             <br /><br />
             <Button onClick={handleBmi} variant="primary">Calculate BMI</Button>
          </form> 
          <div className="mt-3 fw-bold">{msg}</div>

          {tips && (
            <div className="text-start mt-3 p-3 bg-white rounded shadow-sm border">
              <h5>✨ Health Tips</h5>
              <pre className="text-dark" style={{whiteSpace: "pre-wrap"}}>{tips}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Bmi
