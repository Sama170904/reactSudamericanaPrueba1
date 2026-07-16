import { useState } from "react";

interface Props {
    items: string[];
    heading: string;
}

function ListGroup(props: Props) {
    const [selectedIndex, setSelectedIndex] = useState(-1);

    return (
        <>
            <h1>{props.heading}</h1>
            {props.items.length === 0 && <p>no items found</p>}
            <ul className="list-group">
                {props.items.map((item, index) => (
                    <li
                        key={item}
                        className={
                            selectedIndex === index
                                ? "list-group-item active"
                                : "list-group-item"
                        }
                        onClick={() => {
                            setSelectedIndex(index);
                        }}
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
