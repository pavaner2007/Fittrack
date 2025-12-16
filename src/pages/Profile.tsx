import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { authAPI, getAuthToken, removeAuthToken } from "../services/api.js";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = getAuthToken();
        if (!token) {
          navigate("/login");
          return;
        }

        const response = await authAPI.getProfile();
        if (response.success) {
          setUser(response.user);
        }
      } catch (err: any) {
        setError(err.message);
        if (err.message.includes('authorized')) {
          removeAuthToken();
          localStorage.removeItem('user');
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const calculateBMI = (weight: number, height: number) => {
    const heightInM = height / 100;
    return (weight / (heightInM * heightInM)).toFixed(1);
  };

  const getBMIStatus = (bmi: number) => {
    if (bmi < 18.5) return { status: "Underweight", color: "text-blue-600" };
    if (bmi < 25) return { status: "Normal", color: "text-green-600" };
    if (bmi < 30) return { status: "Overweight", color: "text-yellow-600" };
    return { status: "Obese", color: "text-red-600" };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button 
              onClick={() => navigate("/login")}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl"
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const bmi = calculateBMI(user.weight, user.height);
  const bmiStatus = getBMIStatus(parseFloat(bmi));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Navbar />
      
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent mb-8">
          Profile 👤
        </h1>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20">
          <div className="flex items-center space-x-6 mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-3xl font-bold">{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-gray-500 text-sm">Member since {new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-gray-600 text-sm">Height</p>
                <p className="text-2xl font-bold text-gray-900">{user.height} cm</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-gray-600 text-sm">Weight</p>
                <p className="text-2xl font-bold text-gray-900">{user.weight} kg</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-gray-600 text-sm">BMI</p>
                <p className={`text-2xl font-bold ${bmiStatus.color}`}>{bmi}</p>
                <p className={`text-sm ${bmiStatus.color}`}>{bmiStatus.status}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-gray-600 text-sm">Age</p>
                <p className="text-2xl font-bold text-gray-900">{user.age}</p>
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-xl">
            <p className="text-gray-600 text-sm">Daily Step Goal</p>
            <p className="text-2xl font-bold text-blue-600">{user.dailyStepGoal.toLocaleString()}</p>
            <p className="text-blue-600 text-sm">steps per day</p>
          </div>
          
          <button className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}
