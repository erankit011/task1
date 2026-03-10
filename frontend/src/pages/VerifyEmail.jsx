import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { verifyEmail } from '../api/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { CheckCircle } from 'lucide-react';

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const verify = async () => {
      try {
        await verifyEmail(token);
        setSuccess(true);
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } catch (err) {
        const errorMessage = err.response?.data?.message || 'Verification failed. Please try again.';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      verify();
    }
  }, [token, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-lg p-10 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Email Verified</h1>
          <p className="text-gray-600 mb-6">Your email has been verified successfully. Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg p-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">Email Verification</h1>
        <ErrorMessage message={error} />
        {error && (
          <button
            onClick={() => navigate('/login')}
            className="w-full mt-6 px-8 py-3 text-gray-900 border-2 border-gray-900 rounded-lg hover:bg-gray-50 transition duration-200 font-medium"
          >
            Back to Sign In
          </button>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
