export default defineNuxtRouteMiddleware(async (to, from) => {
  const { ssrSession, session } = useMyAuthStore();
  let isLoggedIn = undefined;

  if (session) {
    isLoggedIn = true;
  } else {
    const data = await ssrSession();
    isLoggedIn = !!data;
  }

  if (!isLoggedIn && to.path != "/" && to.path != "/auth") {
    return navigateTo("/auth");
  }

  if (isLoggedIn && to.path.startsWith("/auth")) {
    return navigateTo("/dashboard");
  }
});
