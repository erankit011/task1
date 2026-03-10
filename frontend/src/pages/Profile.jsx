import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Mail, UserCircle } from 'lucide-react';
import { getProfile } from '../api/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import useAuth from '../hooks/useAuth';

const Profile = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profileData = await getProfile();
        setData(profileData);
        setError('');
        setIsInitialLoad(false);
      } catch (err) {
        // Agar initial load fail ho aur 401 error ho to logout karo
        if (isInitialLoad && err.response?.status === 401) {
          logout();
          navigate('/login');
          return;
        }

        // Agar data pehle se load ho chuka hai to sirf error message show karo
        if (!isInitialLoad) {
          const errorMessage = err.response?.data?.message || 'Failed to refresh profile. Please try again.';
          setError(errorMessage);
          return;
        }

        // Agar koi aur error hai to error message show karo
        const errorMessage = err.response?.data?.message || 'Failed to load profile. Please try again.';
        setError(errorMessage);
        setIsInitialLoad(false);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <div className="max-w-4xl w-full">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <div className="max-w-4xl w-full bg-white rounded-2xl shadow-sm p-8">
          <ErrorMessage message={error} />
          <button
            onClick={() => window.location.reload()}
            className="block mx-auto mt-6 px-8 py-3 text-gray-900 border-2 border-gray-900 rounded-lg hover:bg-gray-50 transition duration-200 font-medium"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {error && data && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center justify-between">
            <p className="text-yellow-800 text-sm flex-1">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="ml-4 px-4 py-2 text-sm font-medium text-yellow-800 bg-yellow-100 rounded-lg hover:bg-yellow-200 transition duration-200 whitespace-nowrap"
            >
              Retry
            </button>
          </div>
        )}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-gray-800 px-8 py-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-white text-gray-700 flex items-center justify-center text-2xl font-bold shadow-lg relative">
                  <UserCircle className="w-20 h-20" />
                </div>
                <div>
                  <h1 className="text-2xl py-2 font-bold text-white">{data?.name}</h1>
                  <p className="text-gray-300 text-sm">{data?.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-5 py-2.5 border-2 border-white rounded-lg hover:bg-white hover:text-gray-700 transition-all duration-200 font-medium text-white"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>

          <div className="p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <User className="w-6 h-6 mr-2" />
              Account Information
            </h2>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <User className="w-5 h-5 text-gray-500 mt-0.5" />
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-gray-500 mb-1">Full Name</p>
                    <p className="text-lg font-semibold text-gray-900">{data?.name}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Mail className="w-5 h-5 text-gray-500 mt-0.5" />
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-gray-500 mb-1">Email Address</p>
                    <p className="text-lg font-semibold text-gray-900">{data?.email}</p>
                    <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
