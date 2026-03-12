function Card({ post }) {
    return (
        <div className="card">
            {/* <img src="https://via.placeholder.com/150" alt="demo" /> */}
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <small>User: {post.userId} | ID: {post.id}</small>
        </div>
    );
}
export default Card;
