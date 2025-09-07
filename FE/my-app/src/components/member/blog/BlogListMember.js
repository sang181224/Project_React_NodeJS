import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom"
function BlogListMember() {
    const [blog, setBlog] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get('http://localhost:3000/api/admin/blog/list');
                console.log(res.data);
                setBlog(res.data);
                setIsLoading(false);
            } catch (error) {
                console.log('Lỗi khi getBlog: ', error);
                setIsLoading(false);
            }
        }
        fetchData();
    }, [])
    const renderBlog = () => {
        if (blog?.length > 0) {
            return blog.map((value, key) => {
                return (
                    <div className="single-blog-post" key={value.id}>
                        <h3>{value.title}</h3>
                        <div className="post-meta">
                            <ul>
                                <li><i className="fa fa-user" /> Mac Doe</li>
                                <li><i className="fa fa-clock-o" /> 1:33 pm</li>
                                <li><i className="fa fa-calendar" /> DEC 5, 2013</li>
                            </ul>
                            <span>
                                <i className="fa fa-star" />
                                <i className="fa fa-star" />
                                <i className="fa fa-star" />
                                <i className="fa fa-star" />
                                <i className="fa fa-star-half-o" />
                            </span>
                        </div>
                        <a href>
                            <img style={{width: '100%', height: '400px', objectFit: 'contain'}} src={`http://localhost:3000/${value.image}`} alt="" />
                        </a>
                        <p>{value.description}</p>
                        <Link className="btn btn-primary" to={`/member/blog/detail/${value.id}`}>Read More</Link>
                    </div>
                )
            })
        }
        return (
            <p>Không có Blog nào!</p>
        )
    }

    if (isLoading) {
        return (
            <p>Đang tải...</p>
        )
    }
    return (
        <div className="blog-post-area">
            <h2 className="title text-center">Latest From our Blog</h2>
            {renderBlog()}
            <div className="pagination-area">
                <ul className="pagination">
                    <li><a href className="active">1</a></li>
                    <li><a href>2</a></li>
                    <li><a href>3</a></li>
                    <li><a href><i className="fa fa-angle-double-right" /></a></li>
                </ul>
            </div>
        </div>
    );
}
export default BlogListMember;