import { create } from "zustand";

export const useStore = create((set) => ({
    homeMessage: "Добро пожаловать на главную страницу!",


    users: [],
    usersLoading: false,
    fetchUsers: async () => {
        set({ usersLoading: true });
        try {
            const res = await fetch('https://jsonplaceholder.typicode.com/users?_limit=13');
            const data = await res.json();
            set({ users: data });
        } catch (err) {
            console.error(err);
        } finally {
            set({ usersLoading: false });
        }
    },


    posts: [],
    postsLoading: false,
    fetchPosts: async () => {
        set({ postsLoading: true });
        try {
            const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=13');
            const data = await res.json();
            set({ posts: data });
        } catch (err) {
            console.error(err);
        } finally {
            set({ postsLoading: false });
        }
    },
}));