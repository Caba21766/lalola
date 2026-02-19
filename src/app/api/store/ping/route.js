export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? "";

  const url = `${process.env.DJANGO_BASE_URL}/api/productos/?q=${encodeURIComponent(q)}`;

  const r = await fetch(url, {
    headers: { "X-Internal-Token": process.env.DJANGO_INTERNAL_TOKEN },
    cache: "no-store",
  });

  const data = await r.json();
  return Response.json(data, { status: r.status });
}