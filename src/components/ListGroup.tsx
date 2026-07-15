function ListGroup() {
    let items = ["Quito", "Guayaquil", "Samborondon", "Machala", "Cuenca"];

    return (
        <>
            <h1>List</h1>
            {items.length === 0 && <p>no items found</p>}
            <ul className="list-group">
                {items.map((item) => (
                    <li
                        key={item}
                        className="list-group-item active"
                        onClick={() => console.log(item)}
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </>
    );
}

//Se lo envuelve en corchetes porque sintaxis js no esta permitido dentro de markdown

//En react no se puede retonar mas de un cotnenedor porque en la converison a javascript es la misma sintaxis
//y hace que se sobrescriba por ende se tiene que usar fragment <><> que es como una grupacion pero de react
export default ListGroup;
