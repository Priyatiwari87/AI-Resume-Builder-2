import { useForm } from "react-hook-form";
import Input from "../components/ui/input";
import Button from "../components/ui/Button";
import { registerUser } from "../services/auth";
import { useNavigate, Link, useLocation } from "react-router-dom";

type FormData = {
  name: string;
  email: string;
  password: string;
  confirm: string;
};

export default function Signup() {
  const { register, handleSubmit } = useForm<FormData>();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || "/builder";

  const onSubmit = (values: FormData) => {
    if (values.password !== values.confirm) {
      alert("Passwords do not match.");
      return;
    }
    const res = registerUser({ name: values.name, email: values.email, password: values.password });
    if (!res.success) {
      alert(res.message || "Could not create account.");
      return;
    }
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <div className="w-full max-w-md space-y-6 rounded-3xl border border-white/10 bg-slate-900/95 p-8 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="space-y-2 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg shadow-emerald-500/20">
            <span className="text-xl font-bold">A</span>
          </div>
          <h2 className="text-3xl font-bold text-white">Create your account</h2>
          <p className="text-sm text-slate-400">Start building your professional resume with secure access to your data.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input {...register("name")} label="Full name" placeholder="Jane Doe" required />
          <Input {...register("email")} label="Email" type="email" placeholder="jane@example.com" required />
          <Input {...register("password")} label="Password" type="password" placeholder="••••••••" required />
          <Input {...register("confirm")} label="Confirm Password" type="password" placeholder="••••••••" required />
          <Button type="submit" className="w-full bg-gradient-to-r from-green-500 to-teal-500 hover:from-emerald-500 hover:to-cyan-500 text-white">Sign up</Button>
        </form>

        <p className="text-center text-sm text-slate-400">
          Already have an account? <Link to="/login" className="font-semibold text-emerald-400 hover:text-emerald-300">Log in</Link>
        </p>
      </div>
    </div>
  );
}
