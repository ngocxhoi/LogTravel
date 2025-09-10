import { defineStore } from "pinia";
import { authClient } from "~~/lib/better-auth/auth-client";

export const useMyAuthStore = defineStore(
  "auth-store",
  () => {
    const session = ref<SessionGlobal | null>(null);
    const loading = ref(false);

    async function getSession() {
      const data = await authClient.getSession();
      return data.data;
    }

    async function ssrSession() {
      try {
        loading.value = true;
        const data = await authClient.useSession(useFetch);
        return data.data.value;
      } catch (error) {
      } finally {
        loading.value = false;
      }
    }

    async function init() {
      loading.value = true;
      try {
        if (session.value) return;
        const data = await getSession();
        session.value = data;
        return data;
      } catch (error) {
        console.error("Error from store: ", error);
      } finally {
        loading.value = false;
      }
    }

    async function signInWithGithub() {
      const { csrf } = useCsrf();
      const headers = new Headers();
      headers.append("csrf-token", csrf);

      await authClient.signIn.social({
        provider: "github",
        errorCallbackURL: "/error",
        fetchOptions: {
          headers,
        },
      });

      await init();
    }

    async function signInWithEmail(credentials: {
      email: string;
      password: string;
    }) {
      const { csrf } = useCsrf();
      const headers = new Headers();
      headers.append("csrf-token", csrf);

      const data = await authClient.signIn.email({
        ...credentials,
        fetchOptions: {
          headers,
        },
      });

      await init();
      await navigateTo("/dashboard");

      return data;
    }

    async function signUpWithEmail(credentials: {
      name: string;
      email: string;
      password: string;
    }) {
      const { csrf } = useCsrf();
      const headers = new Headers();
      headers.append("csrf-token", csrf);

      const data = await authClient.signUp.email({
        ...credentials,
        fetchOptions: {
          headers,
          onSuccess: () => {
            navigateTo("/auth/verify");
          },
        },
      });

      return data;
    }

    async function signOut() {
      const { csrf } = useCsrf();
      const headers = new Headers();
      headers.append("csrf-token", csrf);

      await authClient.signOut({
        fetchOptions: {
          headers,
        },
      });

      await navigateTo("/auth");
      session.value = null;
    }

    async function resendEmailVerification() {
      // await authClient.sendVerificationEmail();
    }

    return {
      session,
      loading,
      init,
      ssrSession,
      signInWithGithub,
      signInWithEmail,
      signUpWithEmail,
      signOut,
      resendEmailVerification,
    };
  },
  {
    // persist: true
  }
);
