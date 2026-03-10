const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="animate-spin rounded-full h-14 w-14 border-b-3 border-gray-900"></div>
    </div>
  );
};

export default LoadingSpinner;
