import { useParams } from "react-router-dom";
// import "./BlogDetail.css"
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import ListComment from "./ListComment";
import CommentForm from "./CommentForm";
function BlogDetail() {
    const { id: blogId } = useParams();
    const [blog, setBlog] = useState({});
    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [replyingToId, setReplyingToId] = useState(null);
    const fetchBlog = async () => {
        try {
            const res = await axios.get(`http://localhost:3000/api/blog/detail/${blogId}`);
            const { comment: fetchComment, ...blogDetail } = res.data;
            setBlog(blogDetail);
            setComments(fetchComment);
        } catch (error) {
            console.log('Lỗi khi getblogbyid');
        }
    }
    useEffect(() => {
        const loadBlog = async () => {
            setIsLoading(true);
            await fetchBlog();
            setIsLoading(false);
        }
        loadBlog();
    }, [blogId]);

    const replyingToComment = useMemo(() => {
        if (!replyingToId) return null;
        // Tìm trong mảng comments đầy đủ để lấy ra object comment tương ứng
        return comments.find(comment => comment.id === replyingToId);
    }, [replyingToId, comments]);

    const handlePostSuccess = () => {
        fetchBlog();
        setReplyingToId(null);
    }

    if (isLoading) {
        return <p>Đang tải...</p>
    }
    const fetchData = () => {
        return (
            <div className="blog-post-area">
                <h2 className="title text-center">Latest From our Blog</h2>
                <div className="single-blog-post">
                    <h3>{blog.title}</h3>
                    <div className="post-meta">
                        <ul>
                            <li><i className="fa fa-user" /> Mac Doe</li>
                            <li><i className="fa fa-clock-o" /> 1:33 pm</li>
                            <li><i className="fa fa-calendar" /> DEC 5, 2013</li>
                        </ul>
                    </div>
                    <a href>
                        <img style={{ width: '100%', height: '400px', objectFit: 'contain' }}s src={`http://localhost:3000/${blog.image}`} alt="" />
                    </a>
                    <p>{blog.content}</p>
                    <div className="pager-area">
                        <ul className="pager pull-right">
                            <li><a href="#">Pre</a></li>
                            <li><a href="#">Next</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        )
    }
    return (
        <>
            {fetchData()}
            <ListComment comments={comments} onReply={setReplyingToId} />
            <CommentForm
                blogId={blogId}
                parentId={replyingToId}
                replyingToComment={replyingToComment}
                onCommentPosted={handlePostSuccess}
                onCancelReply={() => setReplyingToId(null)}
            />
        </>

    );
}
export default BlogDetail;