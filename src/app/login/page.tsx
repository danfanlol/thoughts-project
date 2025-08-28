"use client"
import { supabase } from '@/lib/supabase';

export default function Home(){
    return (
        <div>
            <button onClick={() => supabase.auth.signInWithOAuth({ provider: 'github' })}>
            Sign in with GitHub
            </button>
        </div>
    )
}