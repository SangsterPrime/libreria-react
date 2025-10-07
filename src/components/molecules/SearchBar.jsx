/* eslint-disable react/prop-types */
import SearchInput from '../atoms/SearchInput.jsx'

export default function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="d-flex gap-2">
      <SearchInput value={value} onChange={onChange} placeholder="Buscar libro o autor" />
      <button className="btn btn-primary" onClick={onSearch}>Buscar</button>
    </div>
  )
}
