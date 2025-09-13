import {useEffect} from "react";
import {useStore} from"../store/store.js"

export default function Users(){
    const {users,fetchUsers,loading} = useStore()
    useEffect(()=>{
        if(users.length === 0) fetchUsers()
    },[fetchUsers,users.length])


    return (
        <div>
            <h1>Пользователи</h1>
            {loading && <p>Загрузка...</p>}
            <ul>
                {users.map((u)=>
                    <li key={u.id}>{u.name}({u.email})</li>)}
            </ul>
        </div>
    )
}