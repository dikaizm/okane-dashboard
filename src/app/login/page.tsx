import { Form } from "@/components/form";
import { Brand } from "@/components/stelar-logo";
import { login } from "@/app/actions";

export const metadata = { title: "Sign in — Okane" };

export default function Login() {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <Form action={login} className="card grid w-full max-w-sm gap-3 p-6">
        <div className="space-y-2">
          <Brand />
          <p className="text-sm text-muted">Lead intelligence dashboard</p>
        </div>
        <label className="grid gap-1 text-xs text-muted">
          Password
          <input name="password" type="password" required autoFocus autoComplete="current-password" className="input" />
        </label>
        <button className="btn">Sign in</button>
      </Form>
    </main>
  );
}
