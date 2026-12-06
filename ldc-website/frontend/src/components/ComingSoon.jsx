import StatusPage from "./StatusPage";

const ComingSoon = ({ title, description, message }) => {
  return (
    <StatusPage title={title} heading="Coming Soon!" description={description}>
      {message && (
        <p className="mx-auto mt-5 max-w-[48ch] border-t border-[var(--mainmaroon,#780031)]/30 pt-4 text-sm font-bold text-[var(--mainmaroon,#780031)] sm:text-base">
          {message}
        </p>
      )}
    </StatusPage>
  );
};

export default ComingSoon;
