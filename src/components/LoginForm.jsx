import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/login";
import { useForm } from "react-hook-form";

function Loginform({ onSubmit }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { isPending } = useMutation({
    mutationFn: loginUser,
    onSuccess: () => {
      navigate("/dashboard");
      queryClient.clear();
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  if (isPending) return <p>loading...</p>;
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="email">Email Address</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        {...register("email", {
          required: "Please enter your email address",
          minLength: 8,
        })}
      />
      {/* {errors.email?.message && (
        <ErrorMessage>{errors.email.message}</ErrorMessage>
      )} */}
      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        {...register("password", {
          required: "Please enter your password",
          minLength: 8,
        })}
      />
      {/*  {errors.password?.message && (
        <ErrorMessage>{errors.password.message}</ErrorMessage>
      )} */}

      <button type="submit">Log in</button>
    </form>
  );
}

export default Loginform;
