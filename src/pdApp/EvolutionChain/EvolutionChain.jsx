// * Files
import { formatPokemonName } from "../../utils/helpers/formatPokemon";
import { searchPokemon } from "../../utils/helpers/searchPokemon";
import "./EvolutionChain.css";

function EvolutionChain({ evoChain, onPokemonClick }) {
  const getSpriteUrl = (id) =>
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  // #region agent log
  fetch('http://127.0.0.1:7640/ingest/747a5933-2b9d-45a5-83ea-9ca080bb2fd7',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'0fe43c'},body:JSON.stringify({sessionId:'0fe43c',runId:'pre-fix',hypothesisId:'E',location:'EvolutionChain.jsx:render',message:'evolution render',data:{isArray:Array.isArray(evoChain),length:evoChain?.length??null,names:(evoChain||[]).map((entry)=>entry?.name??null)},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  if (!evoChain.length || !evoChain) return null;

  return (
    <div className="evolution-chain">
      {evoChain.map((name, index) => (
        <div key={name.name} className="evolution-step">
          <div
            className="evolution-pokemon"
            onClick={() => onPokemonClick(name.name)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={getSpriteUrl(name.id)}
              alt={formatPokemonName(name.name)}
              width={80}
              height={80}
              loading="lazy"
            />
            <span>{formatPokemonName(name.name)}</span>
          </div>
          {index < evoChain.length - 1 && (
            <span className="evolution-arrow">→</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default EvolutionChain;
