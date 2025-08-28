import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  const body = await req.json();
  const thoughts = body.thoughts;
  const userId = body.userId;

  // Step 1: Upsert the user (insert if not exists)
  await supabase
    .from('user')
    .upsert({ id: userId });


  // Step 2: Insert the post and link to the user
  const { data: post, error: postError } = await supabase
    .from('post')
    .insert({
      content: thoughts,
      authorId: userId, // Make sure this field matches your Supabase schema
    })
    .select()
    .single();
  if (postError) {
    return Response.json({ error: 'Error creating post', details: postError.message }, { status: 500 });
  }

  return Response.json({ message: 'Received!', data: post });
}