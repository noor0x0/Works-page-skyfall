// src/App.jsx
import React from 'react';
// استيراد المكونات التي أنشأناها
import Header from './components/Header';
import CardGrid from './components/CardGrid';
import Footer from './components/Footer';

// استيراد تنسيق عام بسيط (اختياري)
import './App.css';

function App() {
  return (
    <div className="App">
      {/* الجزء الأول: الهيدر */}
      <Header />

      {/* الجزء الثاني: شبكة البطاقات */}
      <main>
        <CardGrid />
      </main>

      {/* الجزء الثالث: الفوتر */}
      <Footer />
    </div>
  );
}

export default App;