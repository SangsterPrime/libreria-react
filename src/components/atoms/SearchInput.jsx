/* eslint-disable react/prop-types */
export default function SearchInput({ value, onChange, placeholder = 'Buscar...' }) {
  return (
    <input
      type="text"
      className="form-control"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  )
}
