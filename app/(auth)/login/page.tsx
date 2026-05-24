import { Suspense } from "react";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="glass rounded-2xl p-8 skeleton" style={{ height: 420 }} />}>
      <LoginForm />
    </Suspense>
  );
}
