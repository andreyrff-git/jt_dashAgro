const LoadingSpinner = () => (
  <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
    <div className="spinner-border text-primary" role="status">
      <span className="visually-hidden">Carregando...</span>
    </div>
  </div>
);

export default LoadingSpinner;