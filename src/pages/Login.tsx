import { useForm } from "react-hook-form";
import Input from "../components/ui/input";
import Button from "../components/ui/Button";
import { loginUser } from "../services/auth";
import { useNavigate, Link, useLocation } from "react-router-dom";

type FormData = {
  email: string;
  password: string;
};

export default function Login() {
  const { register, handleSubmit } = useForm<FormData>();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || "/builder";

  const onSubmit = (values: FormData) => {
    const res = loginUser(values.email, values.password);
    if (!res.success) {
      alert(res.message || "Login failed.");
      return;
    }
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <div className="w-full max-w-md space-y-6 rounded-3xl border border-white/10 bg-slate-900/95 p-8 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20">
            <span className="text-xl font-bold">A</span>
          </div>
          <h2 className="text-3xl font-bold text-white">Welcome back</h2>
          <p className="text-sm text-slate-400">Sign in to manage your resume and preview your templates.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input {...register("email")} label="Email" type="email" placeholder="jane@example.com" required />
          <Input {...register("password")} label="Password" type="password" placeholder="••••••••" required />
          <Button type="submit" className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white">Log in</Button>
        </form>

        <p className="text-center text-sm text-slate-400">
          Don't have an account? <Link to="/signup" className="font-semibold text-indigo-400 hover:text-indigo-300">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
