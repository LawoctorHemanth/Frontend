const Dashboard = () => {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-lg shadow-xl text-center">
        <h1 className="text-4xl font-bold text-blue-800 mb-4">
          Welcome to the User Dashboard! 🎉
        </h1>
        <p className="text-gray-600">
          You have successfully logged in.
        </p>
        <p className="mt-6 text-sm text-gray-500">
          (You can add all your main application content here.)
        </p>
      </div>
    </div>
  );
};

export default Dashboard;