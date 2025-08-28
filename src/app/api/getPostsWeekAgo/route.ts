import { supabase } from "@/lib/supabase";
import { subWeeks, startOfDay, endOfDay } from "date-fns";

export async function POST(req: Request) {
  const body = await req.json();
  const id = body.userId;


  const today = new Date();
  const lastWeek = subWeeks(today, 1);
  const startOfLastWeek = startOfDay(lastWeek);
  const endOfLastWeek = endOfDay(lastWeek);

  const { data: posts, error } = await supabase
    .from("post")
    .select("*")
    .eq("authorId", id) // Adjust column name if needed
    .gte("createdAt", startOfLastWeek.toISOString())
    .lte("createdAt", endOfLastWeek.toISOString());

  if (error) {
    console.error("Error fetching posts:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(posts);
}