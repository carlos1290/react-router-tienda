import { Link } from "react-router-dom";

function Navbar (){
return(
<div>
<Link to="/">home</Link>
<Link to="sobrenosotros">Sobre nosotros</Link>
<Link to="productos">Productos</Link>
</div>
);

 }

 export default Navbar;