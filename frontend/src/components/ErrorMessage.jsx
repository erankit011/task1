const ErrorMessage = ({ message }) => {
  if (!message) return null;

  return (
    <div className="bg-red-50 border border-red-200 rounded-xl text-red-700 px-4 py-3 mb-5 text-sm">
      {message}
    </div>
  );
};

export default ErrorMessage;
