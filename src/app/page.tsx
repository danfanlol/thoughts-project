'use client'
import React, { useEffect, useState } from "react";
import { supabase } from '@/lib/supabase';

import {redirect, useRouter} from "next/navigation"

export default function Home() {
    const [thoughts, setThoughts] = useState('');
    const [postsWeekAgo, setPostsWeekAgo] = useState([]);
    const [postsMonthAgo, setPostsMonthAgo] = useState([]);
    const [loading, setLoading] = useState(true);


    const handleLogout = async () => {
      const { error } = await supabase.auth.signOut();
      await fetch('/api/logout', { method: 'POST' });

      window.location.href = '/login'; // or your landing page
        
    };
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      const { data: { user } } = await supabase.auth.getUser();
      if (thoughts == ""){
        alert("Please enter text")
        return;
      }

      const res = await fetch('/api/feedback', {
        method: 'POST',
        body: JSON.stringify({ thoughts, userId: user?.id }),
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const result = await res.json();
      alert(result.message);
      setThoughts("");      
    };

    useEffect(() => {
      const fetchPosts = async () => {
        const {data: { user },} = await supabase.auth.getUser();
        if (!user){
          redirect("/login");
        }
        else{
          setLoading(false);
        }
        const res = await fetch('/api/getPostsWeekAgo', {
          method: 'POST',
          body: JSON.stringify({ userId: user?.id }),
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const data = await res.json();
        setPostsWeekAgo(data);

        const res2 = await fetch('/api/getPostsMonthAgo', {
          method: 'POST',
          body: JSON.stringify({ userId: user?.id }),
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const data2 = await res2.json();
        setPostsMonthAgo(data2);
        console.log(data2)
      };

      fetchPosts();
    }, []);
    if (loading) {
      return <div className="h-screen flex flex-col items-center justify-center text-blue-600">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mb-4"></div>
            <p className="text-xl font-semibold">Loading your thoughts...</p>
          </div>; 
    }
  return (
    <div>
      <div className="mt-[10vh] flex justify-center" >
        <form onSubmit={handleSubmit} className = "flex flex-col items-center">
          <label className = "block text-[4vh]"> What's on your mind today? </label>
          <textarea value = {thoughts} onChange={(e) => setThoughts(e.target.value)} placeholder="Type your thoughts here..." className="h-[30vh] w-[50vh] text-center"/>
          <button className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded">
            Submit
          </button >
          
        </form>

      </div>
      <div className = "mt-[4vh]">
        <h2 className="text-[3vh] text-center"> Your thoughts one week ago: </h2>
        {postsWeekAgo.map((post: any) => (
          <div key={post.id}>
            <h2 className="text-center text-[2vh]"> {post.content} </h2>
          </div>
        ))}
      </div>
      <div className = "mt-[4vh]">
        <h2 className="text-[3vh] text-center"> Your thoughts one month ago: </h2>
        {postsMonthAgo.map((post: any) => (
          <div key={post.id}>
            <h2 className="text-center text-[2vh]"> {post.content} </h2>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center">
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-md transition duration-300"
        >
          Logout
        </button>
      </div>
    </div>
    )}