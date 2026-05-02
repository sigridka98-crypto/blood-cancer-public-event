import { AdminLoginForm } from "@/components/admin/admin-login-form";

export default function AdminLoginPage() {
  return (
    <main className="section-shell pb-20">
      <div className="mx-auto max-w-md card p-8 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-leaf">
          Team Access
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">Admin login</h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Sign in with your team credentials to review nonprofit applications and update approval
          decisions.
        </p>
        <div className="mt-8">
          <AdminLoginForm />
        </div>
      </div>
    </main>
  );
}

