import React, { useState } from 'react'
import Cookies from 'js-cookie'
import { useGetAllQuation } from '../hooks/test'
import { useSumbitAnswer } from '../hooks/resultQuiz'
import ErrorPage from '../components/Error'
function Test() {
  const { data, isLoading, error } = useGetAllQuation()
  const SumbitAnswerMutation = useSumbitAnswer()

  const username = Cookies.get('username')

  const logout = () => {
    Cookies.remove('token')
    Cookies.remove('role')
    Cookies.remove('username')
    window.location.reload()
  }

  const [sendAnswer, setAnswers] = useState({})
  const [kelganjavoblar, setkelganjavoblar] = useState({})

  const handleChange = (id, answer) => {
    setAnswers({ ...sendAnswer, [id]: answer })
  }

  const handleSumbit = () => {
    console.log(sendAnswer);
    SumbitAnswerMutation.mutate(
      {
        sendAnswer,
        onSuccess: (data) => {
          setkelganjavoblar(data)
        },
        onError: (err) => {
          console.log(err);
        }
      }
    )
  }

  if (error) {
    return (
      <ErrorPage />
    )
  }


  console.log(kelganjavoblar)

  console.log(`test`, Object.keys(kelganjavoblar).length)

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-12">
      {/* Header: Glassmorphism effect */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/75 border-b border-slate-200">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <span className="text-white font-black text-xl">Q</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-800">QuizMaster</h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Bilim - bu kuch</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            <div className="px-4 py-1">
              <p className="text-[10px] text-slate-500 font-bold uppercase">O'quvchi</p>
              <p className="text-sm font-bold text-slate-800">{username}</p>
            </div>
            <button
              onClick={logout}
              className="bg-white text-rose-500 hover:bg-rose-50 shadow-sm px-4 py-2 rounded-xl text-sm font-bold transition-all active:scale-95"
            >
              Chiqish
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-10">
        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            <p className="mt-4 font-medium text-slate-500 italic">Savollar tayyorlanmoqda...</p>
          </div>
        ) : (
          <>
            {/* Info Bar */}
            <div className="mb-10 flex justify-between items-end">
              <div>
                <h2 className="text-3xl font-black text-slate-800">Bugungi Testlar</h2>
                <p className="text-slate-500">Iltimos, har bir savolni diqqat bilan o'qing.</p>
              </div>
              <div className="text-right hidden md:block">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Umumiy savollar:</span>
                <p className="text-2xl font-black text-indigo-600">{data?.length || 0}</p>
              </div>
            </div>

            {/* Questions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
              {data?.map((item, index) => (
                <div
                  key={item.id}
                  className="group bg-white border border-slate-200 rounded-[2rem] p-8 transition-all duration-300 hover:border-indigo-300 hover:shadow-[0_20px_50px_rgba(79,70,229,0.1)] relative overflow-hidden"
                >
                  {/* Background Decoration */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-slate-50 rounded-full group-hover:bg-indigo-50 transition-colors duration-300"></div>

                  <div className="relative">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 font-bold text-sm">
                        {index + 1}
                      </span>
                      <div className="h-px flex-1 bg-slate-100"></div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-800 mb-8 leading-relaxed">
                      {item.question}
                    </h3>

                    <div className="grid gap-4">
                      {['a', 'b', 'c', 'd'].map((option) => (
                        <label
                          key={option}
                          className="relative flex items-center p-4 rounded-2xl border-2 border-slate-50 bg-slate-50/50 cursor-pointer transition-all hover:bg-white hover:border-indigo-200 group/option"
                        >
                          <input
                            onChange={() => handleChange(item.id, option)}
                            name={`${item.id}`}
                            type="radio"
                            className="peer hidden"
                          />
                          {/* Custom Radio Circle */}
                          <div className="w-6 h-6 rounded-full border-2 border-slate-300 flex items-center justify-center peer-checked:border-indigo-600 peer-checked:bg-indigo-600 transition-all">
                            <div className="w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100"></div>
                          </div>

                          <span className="ml-4 font-bold text-slate-400 group-hover/option:text-indigo-400 peer-checked:text-indigo-600 uppercase">
                            {option}
                          </span>
                          <span className="ml-3 font-medium text-slate-600 peer-checked:text-slate-900 leading-tight">
                            {item[option]}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Action */}
            <div className="mt-20 flex flex-col items-center">
              <button
                onClick={handleSumbit}
                className="group relative inline-flex items-center justify-center px-12 py-5 font-bold text-white transition-all duration-200 bg-indigo-600 font-pj rounded-3xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-200"
              >
                Testni Yakunlash
                <svg className="w-5 h-5 ml-3 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <p className="mt-6 text-slate-400 font-medium animate-pulse">Barcha javoblarni tekshirib chiqing!</p>
            </div>
            <div>

            </div>
          </>
        )}

        {Object.keys(kelganjavoblar).length ? (
          <div className=" mt-10 flex justify-center items-center p-6">
            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              {/* Sarlavha qismi */}
              <div className="bg-gradient-to-r from-indigo-600 to-blue-500 p-6 text-center">
                <h2 className="text-white text-2xl font-bold tracking-wide">Test Natijalari</h2>
              </div>

              <div className="p-8">
                {/* Chart qismi */}
                <div className="flex flex-col items-center mb-8">
                  <div className="relative flex items-center justify-center">
                    {/* SVG Chart */}
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="58"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-gray-100"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="58"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={364.4}
                        strokeDashoffset={364.4 - (364.4 * kelganjavoblar.muvaffaqiyat_koeffitsienti) / 100}
                        strokeLinecap="round"
                        className="text-green-500 transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <span className="absolute text-2xl font-black text-gray-800">
                      {kelganjavoblar.muvaffaqiyat_koeffitsienti}%
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-gray-500 uppercase tracking-widest">Muvaffaqiyat</p>
                </div>

                {/* Ma'lumotlar ro'yxati */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl border border-blue-100 transition hover:scale-[1.02]">
                    <span className="text-blue-700 font-semibold">Jami savollar</span>
                    <span className="text-xl font-bold text-blue-900">{kelganjavoblar.jami_savollar}</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-2xl border border-green-100 transition hover:scale-[1.02]">
                    <span className="text-green-700 font-semibold">To'g'ri javoblar</span>
                    <span className="text-xl font-bold text-green-900">{kelganjavoblar.togri_javoblar}</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-red-50 rounded-2xl border border-red-100 transition hover:scale-[1.02]">
                    <span className="text-red-700 font-semibold">Xato javoblar</span>
                    <span className="text-xl font-bold text-red-900">{kelganjavoblar.xato_javoblar}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  )
}

export default Test
