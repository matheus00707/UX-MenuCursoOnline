// App.tsx
import React, { useState } from 'react';
import { FaCode, FaPaintBrush, FaGamepad, FaDatabase } from 'react-icons/fa';
import './App.css';

function App() {
  const [showCursos, setShowCursos] = useState(false);

  return (
    <div className="app-container">
      <aside className="sidebar">
        <ul className="sidebar-list">
          <li>Início</li>
          <li
            className="dropdown"
            onMouseEnter={() => setShowCursos(true)}
            onMouseLeave={() => setShowCursos(false)}
          >
            Cursos
            {showCursos && (
              <div className="dropdown-menu">
                <div className="dropdown-group">
                  <h4><FaCode /> Programação</h4>
                  <p>Front-end → React</p>
                  <p>Back-end → Node</p>
                  <p>Back-end → Python + Django</p>
                </div>
                <div className="dropdown-group">
                  <h4><FaPaintBrush /> Design</h4>
                  <p>UX → Prototipagem</p>
                </div>
                <div className="dropdown-group">
                  <h4><FaGamepad /> Desenvolvimento de Jogos</h4>
                  <p>Unity</p>
                  <p>Unreal</p>
                </div>
                <div className="dropdown-group">
                  <h4><FaDatabase /> Banco de Dados</h4>
                  <p>MySQL</p>
                  <p>MongoDB</p>
                </div>
              </div>
            )}
          </li>
          <li>Blog</li>
          <li>Contato</li>
          <li>Minha Conta</li>
        </ul>
      </aside>

     

    </div>
  );
}

export default App;
