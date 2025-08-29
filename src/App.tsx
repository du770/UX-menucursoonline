import './App.css';
import { useState } from 'react';

function App() {
  const [showSubmenu, setShowSubmenu] = useState(false);

  return (
    <div className="App">
      <nav className="sidebar">
        <ul className="menu">
          <li>
            <a href="#">Início</a>
          </li>
          <li>
            <a href="#">Blog</a>
          </li>
          <li>
            <a href="#">Contato</a>
          </li>
          <li>
            <button
              className="menu-btn"
              onClick={() => setShowSubmenu(!showSubmenu)}
              aria-expanded={showSubmenu}
              aria-controls="submenu-cursos"
            >
              Cursos
            </button>
            {showSubmenu && (
              <ul className="submenu" id="submenu-cursos">
                <li>
                  <strong>Programação</strong>
                  <ul>
                    <li>Front-end: React</li>
                    <li>Back-end: Node</li>
                    <li>Back-end: Python + Django</li>
                  </ul>
                </li>
                <li>
                  <strong>Design</strong>
                  <ul>
                    <li>UX: Prototipagem</li>
                  </ul>
                </li>
                <li>
                  <strong>Desenvolvimento de Jogos</strong>
                  <ul>
                    <li>Unity</li>
                    <li>Unreal</li>
                  </ul>
                </li>
                <li>
                  <strong>Banco de dados</strong>
                  <ul>
                    <li>MySQL</li>
                    <li>MongoDB</li>
                  </ul>
                </li>
              </ul>
            )}
          </li>
          <li>
            <a href="#">Minha Conta</a>
          </li>
        </ul>
      </nav>
      <main>
        {/* Conteúdo principal */}
      </main>
    </div>
  );
}

export default App;