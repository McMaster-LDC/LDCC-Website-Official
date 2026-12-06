import { Link } from "react-router-dom";
import StatusPage from "./StatusPage";

const NotFound = () => {
  return (
    <StatusPage
      title="Page Not Found"
      heading="404"
      description="We couldn't find the page you were looking for."
    >
      <Link
        to="/"
        className="mt-7 inline-flex min-h-11 items-center justify-center border-2 border-[#211a1b] bg-[var(--mainyellow,#ffca38)] px-4 py-2 text-sm font-black uppercase tracking-wide shadow-[3px_3px_0_#211a1b] transition-colors hover:bg-[var(--mainmaroon,#780031)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mainmaroon,#780031)]"
      >
        Return Home
      </Link>
    </StatusPage>
  );
};

export default NotFound;
