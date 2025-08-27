import { useState } from 'react'
import "../Css/Style.css"
import "../Css/tudo.css"
import "../Css/evento.css"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<header>
       <div className="logo">
            <img src="../images/Logo.png" alt="artScript"> </img>
            <span className="botaoHeader" id="Opcoes"> <a href="../html/Home.html"> Home</a></span>
            <span className="botaoHeader" id="Opcoes"> <a href="../html/sobre.html"> Sobre</a></span>
          <span className="botaoHeader" id="Opcoes"> <a href="../html/evento.html"> Evento</a></span>
        </div>
        <div className="search-bar">
            <input type="text" placeholder="Pesquisar"/>
            <button className="clear-button">×</button>
        </div>
        <div className="profile-menu">
           

<div className="botao-container">
        <div className="texto-area">
            <span className="texto"> <a href="./Login.html"> login </a></span>
        </div>
        <div className="imagem-area">
            <img src="../images/download.jfif" alt="Avatar do usuário"> </img>
            <div className="imagem-placeholder"></div>
        </div>
    </div>

            <nav className="nav">
                <button className="menu-toggle">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </nav>
        </div>
    </header>

    <section className="promo-banners">
        <div className="banner1">
            <img src="../images/banner1.jpg" alt="New Art Exhibition"/>
        </div>
        <div className="banner">
            <img src="../images/banner2.jpg" alt="Background"/>
        </div>
        <div className="banner1">
            <img src="../images/banner3.jpg" alt="Rei Melão"/>
        </div>
    </section>

    <section className="category-filters">
        <div className="filter">Todos</div>
        <div className="filter">Grafite</div>
        <div className="filter">Ilustrações</div>
        <div className="filter">Pinturas</div>
        <div className="filter">Desenhos</div>
    </section>

    <main className="gallery">


        <div className="art-tile">
            <img src="../images/art1.jpg" alt="Arte Urbana"/>
        </div>
        <div className="art-tile">
            <img src="../images/art1.jpg" alt="Retrato Azul"/>
        </div>
        <div className="art-tile">
            <img src="../images/art1.jpg" alt="Arte Abstrata"/>
        </div>
        <div className="art-tile">
            <img src="../images/art1.jpg" alt="Retrato Floral"/>
        </div>
        <div className="art-tile">
            <img src="../images/art1.jpg" alt="Arte Abstrata"/>
        </div>
        <div className="art-tile">
            <img src="../images/art1.jpg" alt="Arte Abstrata"/>
        </div>



        <div className="art-tile">
            <img src="../images/art2.jpg" alt="Cena Noturna"/>
        </div>
        <div className="art-tile">
            <img src="../images/art2.jpg" alt="Lampião"/>
        </div>
        <div className="art-tile">
            <img src="../images/art2.jpg" alt="Paisagem Urbana"/>
        </div>
        <div className="art-tile">
            <img src="../images/art2.jpg" alt="Gato Piano"/>
        </div>
        <div className="art-tile">
            <img src="../images/art2.jpg" alt="Paisagem Urbana"/>
        </div>
        <div className="art-tile">
            <img src="../images/art2.jpg" alt="Paisagem Urbana"/>
        </div>


        <div className="art-tile">
            <img src="../images/art3.jpg" alt="Esboço Perfil"/>
        </div>
        <div className="art-tile">
            <img src="../images/art3.jpg" alt="Estudo Cabeças"/>
        </div>
        <div className="art-tile">
            <img src="../images/art3.jpg" alt="Retrato Cartoon"/>
        </div>
        <div className="art-tile">
            <img src="../images/art3.jpg" alt="Retrato Feminino"/>
        </div>
        <div className="art-tile">
            <img src="../images/art3.jpg" alt="Retrato Cartoon"/>
        </div>
        <div className="art-tile">
            <img src="../images/art3.jpg" alt="Retrato Cartoon"/>
        </div>


    </main>
    </>
  )
}

export default App
