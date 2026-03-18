
import { useParams } from "react-router-dom";
import data from "../data";

export default function Equipamento(){
  const { id } = useParams();
  const eq = data.find(e => e.id === id);

  if(!eq) return <p>Não encontrado</p>;

  return (
    <div style={{padding:20}}>
      <h2>{eq.nome}</h2>
      <p>Estado: {eq.estado}</p>
      <p>Última calibração: {eq.ultima}</p>
      <p>Próxima calibração: {eq.proxima}</p>
      <p>Equipa: {eq.equipa}</p>
      <p>Localização: {eq.localizacao}</p>
      <a href={eq.datasheet} target="_blank">Datasheet</a>
      <p>{eq.notas}</p>
    </div>
  );
}
