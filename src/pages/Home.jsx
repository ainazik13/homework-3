import {useEffect} from "react";
import {useStore} from "../store/store.js"
import {Link} from "react-router-dom";

export default  function Home(){
    const {posts,fetchPosts,loading} = useStore()
    useEffect(()=>{
        if(posts.length===0) fetchPosts()
    },fetchPosts,posts,length)

    return(
        <div>
            <h1>Посты</h1>
            {loading && <p>Загрузка...</p>}
            <ul>
                {posts.map((p)=>(
                    <li key={p.id}>
                        <Link to={`/posts/${p.id}`}>{p.title}</Link>
                    </li>
                    ))}
            </ul>

        </div>
    )
}
