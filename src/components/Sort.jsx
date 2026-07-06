function Sort({ sort, setSort }) {
  return (
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="sort"
    >
      <option value="">Sort By</option>
      <option value="low">Price Low → High</option>
      <option value="high">Price High → Low</option>
      <option value="rating">Rating</option>
    </select>
  );
}

export default Sort;