import Loginform from "../components/LoginForm";
import { loginUser } from "../api/login";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
function Login() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [loginSuccess, setLoginSuccess] = useState(false);

  const {
    mutate,
    isPending,
    error: loginError,
  } = useMutation({
    mutationFn: loginUser,
    onSuccess: () => {
      setLoginSuccess(true);
      queryClient.clear();
    },
  });

  useEffect(() => {
    if (loginSuccess) {
      navigate("/dashboard");
    }
  }, [loginSuccess, navigate]);

  if (isPending || loginSuccess) return <p>loading...</p>;
  return (
    <div>
      <Loginform onSubmit={mutate} />
    </div>
  );
}

export default Login;
