import {useParams} from 'react-router-dom'
import {useStore} from "../store/store.js"

export default function Posts(){
    const {id} = useParams()
    const {posts} = useStore()

    const post = posts.find((p)=>p.id ===Number(id))

    if(!post) return <p>Пост не найден</p>

    return (
        <div>
            <h1>{post.title}</h1>
            <p>{posts.body}</p>
        </div>
    )
}