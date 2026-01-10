import style from "./Header.module.css"
import Logo from "./Logo";
import NavLinks from "./navBarLinks"
function Header() {
  return (
    <header className={`dGrid ${style.header}`}>
      <div className={`dGrid ${style.navbar}`}>
        <Logo />
        <button> <img src="https://img.icons8.com/?size=100&id=3096&format=png&color=000000" alt="" /></button>
        {/* qui andranno inseriti i link con display none */}
        
      </div>
      <div className={`dGrid ${style.navLink}`}>
        <Logo/>
      </div>
      <div className={`dGrid ${style.headerBottom}`}>
        <div className={style.bannerImage}>
                  <img src="../public/imgs/banner-image.png" alt="" />
        </div>
        <div className={style.bannerBg}>
         <div>
            <h1>Rubber Duck Drbuggings</h1>
            <p>Spiegare il codice a una paperella di gomma aiuta i programmatori a chiarire il pansiero e individuare errori nascosti.</p>
            <button>ACQUISTALA SUBITO!</button>
         </div>
        </div>
      </div>

    </header>


  )
}
export default Header;