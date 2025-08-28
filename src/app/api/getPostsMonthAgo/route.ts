import { supabase } from "@/lib/supabase";
import { subMonths, startOfDay, endOfDay } from "date-fns";

export async function POST(req: Request) {
  const body = await req.json();
  const id = body.userId;


  const today = new Date();
  const lastMonth = subMonths(today, 1);
  const startOfLastMonth = startOfDay(lastMonth);
  const endOfLastMonth = endOfDay(lastMonth);

  const { data: posts, error } = await supabase
    .from("post")
    .select("*")
    .eq("authorId", id) // Adjust column name if needed
    .gte("createdAt", startOfLastMonth.toISOString())
    .lte("createdAt", endOfLastMonth.toISOString());

  if (error) {
    console.error("Error fetching posts:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(posts);
}