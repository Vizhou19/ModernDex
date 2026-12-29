import "./SideButtons.css";

const min_id = 1;
const max_id = 1025;

function SideButtons({ nameId, speciesId, setNameId, children }) {
  const numericNameId = Number(nameId);
  const currentId =
    Number.isInteger(numericNameId) &&
    numericNameId >= min_id &&
    numericNameId <= max_id
      ? numericNameId
      : speciesId;

  const goToPrevious = (event) => {
    event.preventDefault();
    if (!currentId || currentId <= min_id) return;
    setNameId(currentId - 1);
  };

  const goToNext = (event) => {
    event.preventDefault();
    if (!currentId || currentId >= max_id) return;
    setNameId(currentId + 1);
  };

  const handleLeftKeyPress = (event) => {
    if (event.key === "ArrowLeft") goToPrevious();
  };

  const handleRightKeyPress = (event) => {
    if (event.key === "ArrowRight") goToNext();
  };

  return (
    <div className="side-buttons">
      <div className="side-rail">
        <button
          type="button"
          className="side-button sb-left"
          onClick={goToPrevious}
          onKeyDown={handleLeftKeyPress}
          disabled={!currentId || currentId <= min_id}
          aria-label="Previous Pokémon"
        >
          &lt;
        </button>
      </div>
      <div className="side-buttons-content">{children}</div>
      <div className="side-rail">
        <button
          type="button"
          className="side-button sb-right"
          onClick={goToNext}
          onKeyDown={handleRightKeyPress}
          disabled={!currentId || currentId >= max_id}
          aria-label="Next Pokémon"
        >
          &gt;
        </button>
      </div>
    </div>
  );
}

export default SideButtons;
