import { useState, type FormEvent } from "react";
import { api } from "~/api";

export const LoginPage = () => {
  const [status, setStatus] = useState<number | undefined>();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    fetch(api.auth.login, {
      method: "POST",
      credentials: "include",
      body: formData,
    })
      .then((res) => {
        if (res.ok) window.location.href = "/admin/";
        else setStatus(res.status);
      })
      .catch((err) => setStatus(500));
  };

  return (
    <main className="animate-fade-up w-full min-h-screen flex justify-center items-center">
      <form className="w-full max-w-md" onSubmit={handleSubmit}>
        <article className="w-full">
          <i>login</i>
          <h5>Sign in</h5>
          <div style={{ paddingTop: "1.5rem" }}>
            <label htmlFor="username">Username</label>
            <div className={`field ${status && "invalid"} border`}>
              <input type="text" name="username" id="username" />
              {status && (
                <span className="error">
                  {status === 400
                    ? "Invalid Username"
                    : "Internal Server Error"}
                </span>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <div className={`field ${status && "invalid"} border`}>
              <input type="password" name="password" id="password" />
              {status && (
                <span className="error">
                  {status === 400
                    ? "Invalid Password"
                    : "Internal Server Error"}
                </span>
              )}
            </div>
          </div>
          <nav className="w-full right-align">
            <button type="submit">
              <i>login</i>
              Sign in
            </button>
          </nav>
        </article>
      </form>
    </main>
  );
};
