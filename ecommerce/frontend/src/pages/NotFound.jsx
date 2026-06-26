import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="container-pad grid min-h-[620px] place-items-center py-10 text-center">
    <div>
      <p className="text-sm font-bold uppercase tracking-wide text-brand-700">404</p>
      <h1 className="mt-3 text-5xl font-black">Page not found</h1>
      <p className="mt-4 text-stone-600">The page you are looking for does not exist.</p>
      <Link to="/" className="btn-primary mt-7">
        Go home
      </Link>
    </div>
  </section>
);

export default NotFound;
