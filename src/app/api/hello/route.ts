export function GET(request: Request) {
  return Response.json([
    { world: "Hello, World!", loremIpsum: "Lorem ipsum dolor sit amet." },
  ]);
}
