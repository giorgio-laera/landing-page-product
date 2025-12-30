import style from "./Header.module.css"
import Logo from "./Logo";
import NavLinks from "./navBarLinks"
function Header() {
    return (
        <header className={style.header}>
            {/* navBar */}
            <div className={`dFlex ${style.navbar}`}>
                <Logo />
                <div >
                    <button> <img src="https://img.icons8.com/?size=100&id=3096&format=png&color=000000" alt="" />
      </button>

                </div>
            </div>
            <div className={`dFlex ${style.containerMenu}`}>
                <div className="dFlex">
                    <Logo />
                    <button>X</button>
                </div>
                
                <ul>
                    <NavLinks />
                </ul>
            </div>
            <div className={style.containerBanner}>
                <img src="/public/imgs/banner-image.png" alt="" />

            </div>
            <div className={`dFlex ${style.bannerBg}`}>
                <div>
                    <h1>Rubber Duck Debuggins</h1>
                    <p>Spiegare il codice a una paperella di gomma aiuta i programmatori a chiarire il pensiero e individuare errori nascosti</p>
                    <a href="#">ACQUISTALA SUBITO!</a>
                </div>
            </div>

        </header>


    )
}
export default Header;