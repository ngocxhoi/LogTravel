export default defineEventHandler(async (event) => {
  const userId = event.context.userId;

  return Response.json(
    {
      loggedIn: !!userId,
      redirectTo: !!userId ? undefined : "/auth",
    },
    {
      status: 200,
    }
  );
});
