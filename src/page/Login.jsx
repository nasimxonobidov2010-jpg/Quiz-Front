import React, { useState } from 'react';
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom';
import { useLogin } from '../hooks/auth';
import toast from 'react-hot-toast';

const Login = () => {
  const loginMutation = useLogin()
  const nav = useNavigate()

  const [formData, setFormData] = useState({
    ism: '',
    parol: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    loginMutation.mutate(
      {
        formData,
        onSuccess: (data) => {
          toast.success(data.message)
          Cookies.set('role', data?.role)
          Cookies.set('token', data?.token)
          Cookies.set('username', data?.username)
          if(data?.role == 'admin'){
            nav('/admin')
          }
          else{
            nav('/test')
          }
          window.location.reload()
        },
        onError: (err) => {
          toast.error(err.response.data.message)
        }
      }
    )

  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Ism maydoni */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Ism</label>
            <input
              type="text"
              name="ism"
              value={formData.ism}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="Ismingizni kiriting"
              required
            />
          </div>

          {/* Parol maydoni */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Parol</label>
            <input
              type="password"
              name="parol"
              value={formData.parol}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Yuborish tugmasi */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300 mt-4"
          >
            Ma'lumotlarni yig'ish
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;