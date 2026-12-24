import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="section">
      <div className="panel">
        <h2>page not found</h2>
        <p className="prose">The page you asked for is not here.</p>
        <p>
          <Link className="pill" href="/">
            back home
          </Link>
        </p>
      </div>
    </main>
  );
}
