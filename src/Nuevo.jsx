import './estilo.css'
function Nuevo(props){
    return (
        <div className="padre">
            <h1><div className="padre">{props.tit}</div></h1><br />
            <br />
            <div>hola:{props.nom}</div>
        </div>
    );
}
export default Nuevo