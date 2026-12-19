import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: "center", minHeight: "60vh" }}>
      <div className="container">
        <span className="eyebrow">Error 404</span>
        <h1 style={{ fontSize: "clamp(3rem,8vw,6rem)" }} className="grad-text">Page not found</h1>
        <p className="lead" style={{ margin: "12px auto 28px" }}>The page you are looking for has moved or does not exist.</p>
        <Link href="/" className="btn btn-primary btn-lg">Back to Home</Link>
      </div>
    </section>
  );
}
