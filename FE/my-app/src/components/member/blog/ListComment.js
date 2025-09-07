function ListComment({ comments, onReply }) {
    const parentComments = comments.filter(c => c.level === 0);
    const renderComments = () => {
        return parentComments.map(parent => {
            return (
                <li className="media" key={parent.id}>
                    <a className="pull-left" href="#">
                        <img className="media-object" src={`http://localhost:3000/${parent.image_user}`} alt="" style={{ width: '100px' }} />
                    </a>
                    <div className="media-body">
                        <ul className="sinlge-post-meta">
                            <li><i className="fa fa-user" />{parent.name_user}</li>
                        </ul>
                        <p>{parent.comment}</p>
                        <button className="btn btn-primary" onClick={() => onReply(parent.id)}><i className="fa fa-reply" />Replay</button>
                    </div>
                    <ul className="media-list">
                        {
                            comments.filter(children => children.level === parent.id)
                                .map(children => {
                                    return (
                                        <li className="media second-media" key={children.id}>
                                            <a className="pull-left" href="#">
                                                <img className="media-object" src={`http://localhost:3000/${children.image_user}`} alt="" style={{ width: '100px' }} />
                                            </a>
                                            <div className="media-body">
                                                <ul className="sinlge-post-meta">
                                                    <li><i className="fa fa-user" />{children.name_user}</li>
                                                </ul>
                                                <p>{children.comment}</p>
                                                <button className="btn btn-primary" onClick={() => onReply(parent.id)}><i className="fa fa-reply" />Replay</button>
                                            </div>
                                        </li>
                                    )
                                })
                        }
                    </ul>
                </li>
            )
        })
    }
    return (
        <div className="response-area">
            <h2>3 RESPONSES</h2>
            <ul className="media-list">
                {renderComments()}
            </ul>
        </div>
    )
}
export default ListComment;