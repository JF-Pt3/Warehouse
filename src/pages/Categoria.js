
import { useParams, Link } from "react-router-dom";
import data from "../data";

export default function Categoria(){
  const { tipo } = useParams();
  const lista = data.filter(e => e.tipo === tipo);

  return (
    <div style={{padding:20}}>
      <h2>{tipo}</h2>
      <ul>
        {lista.map(e => (
          <li key={e.id}>
            <Link to={`/equipamento/${e.id}`}>{e.nome}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
