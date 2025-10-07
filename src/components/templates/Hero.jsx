// eslint-disable-next-line react/prop-types
export default function Hero({ image, title, subtitle, children }) {
  return (
    <header className="hero position-relative overflow-hidden rounded-3 mb-4">
      {image && (
        <img src={image} alt="" className="w-100 hero-img" />
      )}
      <div className="hero-overlay"></div>
      <div className="hero-content container py-5">
        {title && <h1 className="display-5 fw-bold text-white mb-2">{title}</h1>}
        {subtitle && <p className="lead text-white-50 mb-3">{subtitle}</p>}
        {children}
      </div>
    </header>
  )}
