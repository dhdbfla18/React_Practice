import { useEffect, useState } from "react";

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      });
  }, []);
  if (loading) return <p>불러오는 중...</p>;
  if (posts.length === 0) return <p>문서가 없습니다</p>;

  return (
    <>
      <div>
        <h2>게시글 목록 ({posts.length}개)</h2>
        <ul>
          {posts.slice(0, 5).map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      </div>

      {/* 삼항연산자 버전
    {loading ? (
      <p>불러오는 중...</p>
    ) : posts.length === 0 ? (
      <p>문서가 없습니다</p>
    ) : (
      <div>
        <h2>게시글 목록 ({posts.length}개)</h2>
        <ul>
          {posts.slice(0, 5).map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      </div>
    )} */}
    </>
  );
}
