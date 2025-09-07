import axios from "axios";
import { useEffect, useRef, useState } from "react";

function CommentForm({ blogId, parentId, onCommentPosted, replyingToComment, onCancelReply }) {
    const [content, setContents] = useState("");
    const [error, setError] = useState('');
    const userData = JSON.parse(localStorage.getItem('user'));

    const textareaRef = useRef(null);

    // Tự động focus vào ô bình luận khi người dùng bấm "Reply"
    useEffect(() => {
        if (parentId) {
            textareaRef.current.focus();
        }
    }, [parentId]);

    const handleInput = (e) => {
        setContents(e.target.value);
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!userData) {
            setError('Bạn cần đăng nhập để bình luận');
            return;
        }
        if (!content.trim()) {
            setError('Không được để trống');
            return;
        }
        try {
            const commentData = {
                comment: content,
                parentId: parentId
            }
            const config = {
                headers: {
                    'Authorization': 'Bearer ' + userData.token,
                    'Content-Type': 'application/json'
                }
            }
            const response = await axios.post(`http://localhost:3000/api/blog/detail/comment/${blogId}`, commentData, config);
            console.log(response);
            alert('Đã gửi bình luận');
            onCommentPosted();
            setContents('');
        } catch (error) {
            setError(error.response?.data?.error);
            console.error("Lỗi khi bình luận: ", error);
        }
    }
    return (
        <div className="replay-box">
            <div className="row">
                <div className="col-sm-12">
                    <h2>{replyingToComment ? `Trả lời bình luận của ${replyingToComment.name_user}` : 'Leave a replay'}</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="text-area">
                            <div className="blank-arrow">
                                <label>Your Comment</label>
                            </div>
                            <span>*</span>
                            <textarea
                                ref={textareaRef}
                                name="message"
                                rows={5}
                                value={content}
                                onChange={handleInput}
                            />
                            {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
                            <div style={{display: 'flex', gap: '10px'}}>
                                <button className="btn btn-primary" type="submit">
                                    Post Comment
                                </button>
                                {replyingToComment && (
                                    <button type="button" onClick={onCancelReply} className="btn btn-primary    ">
                                        Hủy
                                    </button>
                                )}
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default CommentForm;