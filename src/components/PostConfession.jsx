function PostConfession({ message, setMessage, handleSubmit }) {

  return (
    <div style={{textAlign:"center",marginTop:"60px"}}>

      <h2>Share Your Confession</h2>

      <textarea
        rows="4"
        cols="50"
        placeholder="Write your confession..."
        value={message}
        onChange={(e)=>setMessage(e.target.value)}
        style={{
          padding:"10px",
          borderRadius:"10px",
          border:"none"
        }}
      />

      <br/><br/>

      <button
        onClick={handleSubmit}
        style={{
          padding:"10px 20px",
          borderRadius:"20px",
          background:"linear-gradient(45deg,#8b5cf6,#06b6d4)",
          border:"none",
          color:"white",
          cursor:"pointer"
        }}
      >
        Post Spill
      </button>

    </div>
  )
}

export default PostConfession