const Signup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">

      <div className="bg-white shadow-xl rounded-xl p-10 w-full max-w-md">

        <h2 className="text-2xl font-bold text-purple-900 text-center">
          Join the MOHXWIN Waitlist
        </h2>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full mt-6 px-4 py-3 border rounded-lg"
        />

        <button className="w-full mt-4 bg-yellow-400 text-purple-900 py-3 rounded-lg font-semibold">
          Join Waitlist
        </button>

      </div>

    </div>
  );
};

export default Signup;