
import NavLinks from "../data/navBarLinks"
function NavBarLinks(){
return(
    NavLinks.map(link=>{
        return(
            <li><a key={link.id} href="#">{link.nome}</a></li>
        )
    })
)
}
export default NavBarLinks