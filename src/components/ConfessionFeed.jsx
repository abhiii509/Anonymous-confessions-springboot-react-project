function ConfessionFeed({ confessions, likeConfession, deleteConfession }) {

  return (

    <div className="feed">

      {confessions.map((confession) => (

        <div className="card" key={confession.id}>

          <div className="user">

            <img
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${confession.id}`}
              alt="avatar"
              className="avatar"
            />

            <span className="username">
              Anonymous User
            </span>

          </div>

          <p className="message">
            {confession.message}
          </p>

          <div className="actions">

            <button onClick={() => likeConfession(confession.id)}>
              ❤️ {confession.likes}
            </button>

            <button onClick={() => deleteConfession(confession.id)}>
              🗑 Delete
            </button>

          </div>

        </div>

      ))}

    </div>

  )

}

export default ConfessionFeed
