import React, { useState } from 'react';
import { useAddQuation } from '../hooks/addTest';
import toast from 'react-hot-toast';
import { useUpdate } from '../hooks/UpdateQuiz';

const UpdateForm = ({ children, id }) => {

    const updateMutation = useUpdate()
    // Modal holatini boshqarish
    const [isOpen, setIsOpen] = useState(false);

    const AddMutation = useAddQuation();

    const [formData, setFormData] = useState({
        question: "",
        a: "",
        b: "",
        c: "",
        d: "",
        correct_answer: ""
    });

    // Modalni ochish va yopish funksiyalari
    const toggleModal = () => setIsOpen(!isOpen);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // React Query mutatsiyasi
        updateMutation.mutate({
            id,
            quizData: { ...formData }, // ID ni ham yuborish kerak bo'lsa
            onSuccess: (data) => {
                toast.success(data?.message || "Muvaffaqiyatli saqlandi");
                toggleModal(); // Faqat muvaffaqiyatli bo'lsa yopiladi
            },
            onError: (err) => {
                toast.error(err.response?.data?.message || "Xatolik yuz berdi");
            }
        });
    };

    return (
        <>
            {/* Modalni ochuvchi element (tugma bo'lishi mumkin) */}
            <div onClick={toggleModal} className="inline-block">
                {children}
            </div>

            {/* Modal oynasi */}
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-300">

                        {/* Modal Header */}
                        <div className="relative bg-indigo-600 p-8 text-white">
                            <h2 className="text-2xl font-bold">Testni yangilash</h2>
                            <p className="text-indigo-100 text-sm mt-1">ID: {id} uchun ma'lumot kiriting</p>
                            <button
                                onClick={toggleModal}
                                className="absolute top-6 right-6 text-white/80 hover:text-white transition-transform hover:rotate-90"
                            >
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Form Section */}
                        <form onSubmit={handleSubmit} className="p-8 space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Savol matni</label>
                                <textarea
                                    name="question"
                                    required
                                    value={formData.question}
                                    onChange={handleChange}
                                    placeholder="Savolni kiriting..."
                                    className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 focus:border-indigo-500 outline-none resize-none transition-all"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {['a', 'b', 'c', 'd'].map((opt) => (
                                    <div key={opt}>
                                        <label className="block text-[11px] uppercase font-black text-indigo-500 mb-1 ml-1">{opt} varianti</label>
                                        <input
                                            type="text"
                                            name={opt}
                                            required
                                            value={formData[opt]}
                                            onChange={handleChange}
                                            placeholder={`Javob ${opt.toUpperCase()}`}
                                            className="w-full px-5 py-3 rounded-xl border-2 border-slate-50 bg-slate-50 focus:bg-white focus:border-indigo-400 outline-none transition-all"
                                        />
                                    </div>
                                ))}
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">To'g'ri javob</label>
                                <select
                                    name="correct_answer"
                                    value={formData.correct_answer}
                                    onChange={handleChange}
                                    className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 bg-white focus:border-green-500 outline-none cursor-pointer font-bold text-slate-600"
                                >
                                    <option value="a">A varianti</option>
                                    <option value="b">B varianti</option>
                                    <option value="c">C varianti</option>
                                    <option value="d">D varianti</option>
                                </select>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={toggleModal}
                                    className="flex-1 py-4 font-bold text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    Bekor qilish
                                </button>
                                <button
                                    type="submit"
                                    disabled={AddMutation.isLoading}
                                    className="flex-1 py-4 bg-indigo-600 rounded-2xl font-bold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50"
                                >
                                    {AddMutation.isLoading ? "Saqlanmoqda..." : "Saqlash"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default UpdateForm;