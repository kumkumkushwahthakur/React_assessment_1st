import React from 'react'
import profile from './assets/profile.jpg'
import './App.css'

function App() {
  return (
    <div className='container'>
    <img src={profile} alt="profile" />
    <div className='head'>
    <h4>Kumkum</h4>
    <h4>Thakur</h4>
    </div>
    <p>SEO Expert</p>
    <div className='following'>
    <div>
    <p>Following</p>
    <p>1k</p>
    </div>
    <div>
    <p>Followers</p>
    <p>8k</p>
    </div>
    <div>
    <p>Posts</p>
    <p>500</p>
    </div>
    </div>
    <button>Send Message</button>
    <button>Follow Request</button>
    </div>
  )
}

export default App
