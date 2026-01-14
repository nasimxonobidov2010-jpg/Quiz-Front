import React from 'react'
import Cookies from 'js-cookie'
import { useGetAllQuation } from '../hooks/test'
import TestForm from '../components/TestForm'
import { useState } from 'react'
import { FaPenFancy, FaTrashCan } from "react-icons/fa6";
import { useDeleteQuiz, useDeleteQuizId } from '../hooks/daleteQuation'
import toast from 'react-hot-toast'
import UpdateForm from '../components/UpdateForm'

function Admin() {
    const { data, isLoading, error } = useGetAllQuation()
    const deleteMutation = useDeleteQuiz()
    const deleteIdMutation = useDeleteQuizId()

    const username = Cookies.get('username')

    const logout = () => {
        Cookies.remove('token')
        Cookies.remove('role')
        Cookies.remove('username')
        window.location.reload()
    }

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSaveTest = (newTestData) => {
        console.log("Yig'ilgan ma'lumot:", newTestData);
    };

    const handleDeleteAll = () => {
        deleteMutation.mutate({
            onSuccess: (data) => {
                toast.success(data.message)
            },
            onError: (err) => {
                toast.error(err.response.data.message)
            }
        })
    }

    const handleDeleteId = (id) => {
        deleteIdMutation.mutate({
            id,
            onSuccess: (data) => {
                toast.success(data.message)
            },
            onError: (err) => {
                toast.error(err.response.data.error)
            }
        })
    }


    return (
        <div>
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
                                <p className="text-[10px] text-slate-500 font-bold uppercase">Admin</p>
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
                                <div className="flex flex-wrap items-center gap-4 mb-8">
                                    {/* Test Qo'shish Tugmasi */}
                                    <button onClick={() => setIsModalOpen(true)} className="group relative flex items-center gap-2 bg-white text-indigo-600 border-2 border-indigo-100 px-6 py-3 rounded-2xl font-bold shadow-sm hover:shadow-indigo-100 hover:border-indigo-600 hover:bg-indigo-50 transition-all duration-300 active:scale-95">
                                        <div className="bg-indigo-600 text-white rounded-lg p-1 group-hover:rotate-90 transition-transform duration-300">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                            </svg>
                                        </div>
                                        <span>Test Qo'shish</span>
                                    </button>
                                    <TestForm isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveTest} />

                                    {/* Hammasini O'chirish Tugmasi */}
                                    <button onClick={handleDeleteAll} className="group flex items-center gap-2 bg-rose-50 text-rose-600 border border-rose-100 px-6 py-3 rounded-2xl font-bold hover:bg-rose-600 hover:text-white hover:shadow-lg hover:shadow-rose-200 transition-all duration-300 active:scale-95">
                                        <svg className="w-5 h-7 opacity-70 group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                        <span>Hammasini O'chirish</span>
                                    </button>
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
                                                <div className="mt-8 pt-5 border-t border-slate-50 flex justify-end gap-3">
                                                    {/* O'chirish Tugmasi (Delete) */}
                                                    <button onClick={() => handleDeleteId(item.id)} className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-50 text-rose-600 font-bold text-sm transition-all duration-300 hover:bg-rose-100 active:scale-95">
                                                        <div className="p-1.5 bg-white rounded-lg shadow-sm group-hover:bg-rose-600 group-hover:text-white transition-all duration-300">
                                                            <FaTrashCan className="w-3.5 h-3.5" />
                                                        </div>
                                                        <span className="opacity-80 group-hover:opacity-100">O'chirish</span>
                                                    </button>

                                                    

                                                    {/* Tahrirlash Tugmasi (Edit) */}
                                                    <UpdateForm id={item.id} >
                                                        <button className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 text-indigo-600 font-bold text-sm transition-all duration-300 hover:bg-indigo-100 active:scale-95">
                                                            <div className="p-1.5 bg-white rounded-lg shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                                                                <FaPenFancy className="w-3.5 h-3.5" />
                                                            </div>
                                                            <span className="opacity-80 group-hover:opacity-100">Tahrirlash</span>
                                                        </button>
                                                    </UpdateForm>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Footer Action */}
                            <div className="mt-20 flex flex-col items-center">
                                <p className="mt-6 text-slate-400 font-medium animate-pulse">Barcha javoblarni tekshirib chiqing!</p>
                            </div>
                        </>
                    )}
                </main>
            </div>
        </div>
    )    
}



export default Admin
