
import { Link } from "react-router-dom";

export default function Home(){
  const categorias = ["Analisadores","Filtros","Antenas","Inversores","Equipamentos de medição"];

  return (
    <div style={{padding:20}}>
      <h1>Gestão RF — Armazém</h1>
      <p>Aponta o QR code do equipamento para aceder às suas informações</p>
      <ul>
        {categorias.map(c => (
          <li key={c}>
            <Link to={`/categoria/${c}`}>{c}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
