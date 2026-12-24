import { useState, useEffect, useRef } from 'react'
import './App.css'
function App() {
  const [gold, setGold] = useState('--')
const [silver, setSilver] = useState('--')
const [sonaOpen, setSonaOpen] = useState(false)

useEffect(() => {
  fetch('https://api.gold-api.com/price/XAU/INR')
    .then(res => res.json())
    .then(data => setGold(Math.round(data.price / 31.1035*1.17*10).toLocaleString('en-IN')))

  fetch('https://api.gold-api.com/price/XAG/INR')
    .then(res => res.json())
    .then(data => setSilver(Math.round(data.price / 31.1035*1.19*1000).toLocaleString('en-IN')))
}, [])
const [msgs, setMsgs] = useState([{from:'sona', text:'Namaste, I am Sona. How can i help you?'}])
const [input, setInput] = useState('')
const [typing, setTyping] = useState(false)
const msgsRef = useRef(null)
useEffect(() => {
  if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight
}, [msgs])
const sendMsg = () => {
  if (!input.trim()) return
  const q = input.toLowerCase()
  let reply = 'Sorry, I did not understand. Please ask about price, necklace or ring.'
  if (q.includes('hello') || q.includes('hi')) reply = 'Hello! How are you? What would you like to see today?'
  else if (q.includes('price') || q.includes('rate') || q.includes('bhav')) reply = 'Today\'s gold rate is shown at the top of the page.'
  else if (q.includes('diamond')) reply = 'Yes, we have diamond rings in many designs. For more information, please contact our manager or staff from the Contact section.'
else if (q.includes('necklace')) reply = 'Our necklace collection is shown below. Which one did you like? For more information, please contact our manager or staff from the Contact section.'
else if (q.includes('ring')) reply = 'We have many ring designs, gold and diamond both. For more information, please contact our manager or staff from the Contact section.'
else if (q.includes('bangle') || q.includes('kada')) reply = 'We have gold bangles and kadas in many designs. For more information, please contact our manager or staff from the Contact section.'
else if (q.includes('earring') || q.includes('jhumka')) reply = 'We have earrings and jhumkas in gold and diamond. For more information, please contact our manager or staff from the Contact section.'
else if (q.includes('offer') || q.includes('discount')) reply = 'Please contact our manager or staff from the Contact section for today\'s offers.'
else if (q.includes('thank')) reply = 'You are most welcome! Anything else I can help you with?'
else if (q.includes('bye')) reply = 'Goodbye! Visit our shop soon.'
setMsgs([...msgs, {from:'user', text:input}])
setInput('')
setTyping(true)
setTimeout(() => {
  setMsgs(prev => [...prev, {from:'sona', text:reply}])
  setTyping(false)
}, 1000)
}
  return (
  <>
    <div className="navbar">
      <h1 className="logo">Jewels Live</h1>

      <div className="rate-box">
        <p>🟡 Gold: ₹{gold} /10g</p>
        <p>⚪ Silver: ₹{silver} /kg</p>
        <p className="date">Today's Rate • {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
      </div>
    </div>

    <div className="cards">
      <div className="card">
        <img src="https://jagannathjewellers.co.in/assets/placeholders/edit-signature.webp" />
        <h3>Gold Necklace</h3>
        <p>₹45,000</p>
      </div>

      <div className="card">
        <img src="https://sakurajewelry.id/cdn/shop/files/D6X2ZL_1000x.png?v=1786696755" />
        <h3>Diamond Ring</h3>
        <p>₹25,000</p>
      </div>

      <div className="card">
        <img src="https://aabhushanjewellers.in/wp-content/uploads/2026/02/ChatGPT-Image-Feb-14-2026-06_04_33-PM.png" />
        <h3>Gold Earrings</h3>
        <p>₹15,000</p>
      </div>
    </div>
    <section className="contact-section" id="contact">
  <h2>Contact Us</h2>
  <p><b>Shop Name:</b> Shree Jewellers</p>
  <p><b>Address:</b> Shop No. 12, Main Market Road, jaipur</p>
  <p><b>Phone:</b> +91 98XXX XXXXX</p>
  <p><b>Instagram:</b> @shree.jewellers</p>
</section>
    <div className="sona-tag">Ask Sona</div>
<button className="sona-btn" onClick={()=> setSonaOpen(!sonaOpen)}>💬</button>

{sonaOpen && (
<div className="sona-box">
  <div className="sona-head">Sona <span>online..</span></div>
  <div className="sona-msgs" ref={msgsRef}>
  {msgs.map((m,i) => (
    <div key={i} className={m.from === 'sona' ? 'msg-sona' : 'msg-user'}>{m.text}</div>
  ))}
  {typing && <div className="msg-sona">Sona is typing...</div>}
</div>
  <div className="sona-bottom">
    <div className="sona-input">
  <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendMsg()} placeholder="Ask something..." />
  <button onClick={sendMsg}>➤</button>
</div>
    
  </div>
  </div>
)}
</>
)
}

export default App      