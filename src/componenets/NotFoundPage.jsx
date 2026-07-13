import { useNavigate } from "react-router";

const NotFoundPage = () => {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F6F1E7] px-6">
          <div className="max-w-xl w-full text-center">
            {/* The "page number" -- styled like a page you'd find in an old book */}
            <p className="font-serif text-9xl font-bold text-[#23BE0A] leading-none">
              404
            </p>

            {/* Torn-page style divider -- the one bold visual moment */}
            <div className="relative h-3 my-8">
              <svg
                viewBox="0 0 400 12"
                preserveAspectRatio="none"
                className="w-full h-full text-[#B7C9AE]"
              >
                <polyline
                  points="0,6 20,2 40,9 60,3 80,8 100,4 120,10 140,2 160,7 180,3 200,9 220,4 240,8 260,2 280,10 300,4 320,7 340,3 360,9 380,4 400,6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <h1 className="font-serif text-3xl font-semibold text-[#2E2A25] mb-3">
              This page fell out of the book
            </h1>
            <p className="text-[#5C564C] mb-10">
              We looked on every shelf, but the page you're after doesn't exist,
              or it's been moved. Let's get you back to your reading.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate(-1)}
                className="btn btn-outline border-[#23BE0A] text-[#1C9508] hover:bg-[#23BE0A] hover:text-white"
              >
                Go back
              </button>
              <button
                onClick={() => navigate("/")}
                className="btn bg-[#23BE0A] text-white border-none hover:bg-[#1C9508]"
              >
                Go home
              </button>
            </div>
          </div>
        </div>

  );

};

export default NotFoundPage;
