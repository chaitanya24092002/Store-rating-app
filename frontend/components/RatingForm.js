export default function RatingForm({ onRate }) {
  return (
    <select onChange={e => onRate(e.target.value)}>
      <option>Rate</option>
      <option>1</option><option>2</option><option>3</option>
      <option>4</option><option>5</option>
    </select>
  );
}
