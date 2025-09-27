import Post from "./Post";

function PostList() {
  const posts = [
    {
      name: "John Doe",
      time: "1 min ago",
      text: "Check out this amazing view!",
      image: "https://www.w3schools.com/w3images/nature.jpg",
    },
    {
      name: "Jane Doe",
      time: "16 min ago",
      text: "Just relaxing with some coffee ☕",
    },
    {
      name: "Angie Jane",
      time: "32 min ago",
      text: "Have you seen this?",
      image: "https://www.w3schools.com/w3images/lights.jpg",
    },
  ];

  return (
    <div>
      {posts.map((post, index) => (
        <Post key={index} {...post} />
      ))}
    </div>
  );
}

export default PostList;
