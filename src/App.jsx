import React from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Message from './pages/Message';
import Works from './pages/Works';
import Contact from './pages/Contact';

function App() {
  return (
    <Layout>
      <div id="home" className="scroll-mt">
        <Home />
      </div>
      <div id="about" className="scroll-mt">
        <About />
      </div>
      <div id="message" className="scroll-mt">
        <Message />
      </div>
      <div id="works" className="scroll-mt">
        <Works />
      </div>
      <div id="contact" className="scroll-mt">
        <Contact />
      </div>
    </Layout>
  );
}

export default App;
