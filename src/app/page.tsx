'use client';
import Image from "next/image";
import { useGetPostsQuery } from '../features/jsonPlaceholderApi';
import { useEffect, useState } from 'react';
import { fetchUsers } from '../service/usersService';

export default function Home() {
  // RTK Query for posts
  const { data: posts, error: postsError, isLoading: postsLoading } = useGetPostsQuery();

  // Axios for users
  const [users, setUsers] = useState<any[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers()
      .then(setUsers)
      .catch(() => setUsersError('Error loading users'))
      .finally(() => setUsersLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#18181b] p-8 sm:p-20 flex flex-col items-center justify-center gap-12">
      <header className="flex flex-col items-center gap-4">
        <Image className="dark:invert" src="/next.svg" alt="Next.js logo" width={180} height={38} priority />
        <h1 className="text-3xl font-bold tracking-tight">Next.js + Redux Toolkit + RTK Query + Axios</h1>
        <p className="text-gray-500 dark:text-gray-300">JSONPlaceholder Demo</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        {/* Posts Section (RTK Query) */}
        <section className="bg-white dark:bg-zinc-900 rounded-xl shadow p-6 flex-1">
          <h2 className="text-xl font-semibold mb-4">Posts (RTK Query)</h2>
          {postsLoading ? (
            <div className="text-gray-400">Loading posts...</div>
          ) : postsError ? (
            <div className="text-red-500">Error loading posts</div>
          ) : (
            <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
              {posts?.slice(0, 10).map((post: any) => (
                <li key={post.id} className="border-b last:border-b-0 pb-2">
                  <span className="font-medium text-gray-800 dark:text-gray-100">{post.title}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        {/* Users Section (Axios) */}
        <section className="bg-white dark:bg-zinc-900 rounded-xl shadow p-6 flex-1">
          <h2 className="text-xl font-semibold mb-4">Users (Axios Service)</h2>
          {usersLoading ? (
            <div className="text-gray-400">Loading users...</div>
          ) : usersError ? (
            <div className="text-red-500">{usersError}</div>
          ) : (
            <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
              {users.slice(0, 10).map((user: any) => (
                <li key={user.id} className="border-b last:border-b-0 pb-2">
                  <span className="font-medium text-gray-800 dark:text-gray-100">{user.name}</span>
                  <span className="ml-2 text-gray-500 text-xs">({user.email})</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <footer className="text-gray-400 dark:text-gray-500 mt-8 text-sm">Demo app using Next.js, Redux Toolkit, RTK Query, and Axios</footer>
    </div>
  );
}
