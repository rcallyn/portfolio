import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap detail">
      <h1>Page not found</h1>
      <p className="lede">That address doesn’t match anything here.</p>
      <Link className="btn" href="/">
        Go to the home page
      </Link>
    </div>
  );
}
