function Post({
  post: { id, titulo, url, descripcion, likes },
  like,
  eliminarPost,
}) {
  return (
    // Contenedor de columna (grid de Bootstrap)
    <div className="col-12 col-sm-4 mb-4">
      {/* Tarjeta Bootstrap */}
      <div className="card h-100">
        <img
          className="card-img-top"
          src={url}
          alt={titulo}
        />
        <div className="card-body p-3">
          <h4 className="card-title">{titulo}</h4>
          <p className="card-text">{descripcion}</p>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <i
                onClick={() => like(id)}
                className={`fa-heart fa-xl ${
                  likes ? "fa-solid" : "fa-regular"
                }`}
              ></i>
              <span className="ms-1">{likes}</span>
            </div>
            <i
              onClick={() => eliminarPost(id)}
              className="fa-solid fa-x"
            ></i>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Post;

