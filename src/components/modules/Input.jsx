import styles from "./Input.module.css";

function Input({ searchTerm, setSearchTerm, searchHint, searchHints }) {
  return (
    <div className={styles["input"]}>
      <label htmlFor="input">{searchHint}</label>
      <input
        type="text"
        id="input"
        placeholder="Search"
        autoFocus
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {searchHints.length ? (
        <div className={styles["search-result"]}>
          <div className={styles["scroll-wrapper"]}>
            <ul>
              {searchHints.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        searchTerm && (
          <div className={styles["search-result"]}>
            <p>No matching cities.</p>
            <p>Check spelling or capitalization.</p>
          </div>
        )
      )}
    </div>
  );
}

export default Input;
