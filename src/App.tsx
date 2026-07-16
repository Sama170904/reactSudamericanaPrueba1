import ListGroup from "./components/ListGroup";

let items = ["Quito", "Guayaquil", "Samborondon", "Machala", "Cuenca"];
function App() {
    return (
        <div>
            <ListGroup items={items} heading="Cities"></ListGroup>
        </div>
    );
}

export default App;
