export const loginUser = async ({ email, password }) => {
  try {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/api/v1/users/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      }
    );

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Login failed");
    }

    const data = await res.json();

    localStorage.setItem("token", data.token);

    return data.user;
  } catch (err) {
    throw new Error(err.message || "Network error");
  }
};
