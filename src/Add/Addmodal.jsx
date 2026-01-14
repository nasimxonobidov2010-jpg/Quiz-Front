// import Box from '@mui/material/Box';
// import Modal from '@mui/material/Modal';
// import React, { useState } from 'react';
// import { useAddQuation } from '../hooks/addTest';
// import { CgClose } from 'react-icons/cg';
// import { FaPlus } from 'react-icons/fa';

// const style = {
//   position: 'absolute',
//   top: '50%',
//   left: '50%',
//   transform: 'translate(-50%, -50%)',
//   width: 500,
//   bgcolor: 'rgba(255, 255, 255, 0.9)',
//   backdropFilter: 'blur(10px)',
//   border: '1px solid rgba(255, 255, 255, 0.2)',
//   boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
//   borderRadius: 20,
//   p: 6,
// };

// export default function AddModal() {
//   const AddMutation = useAddQuation();

//   const [question, setQuestion] = useState('');
//   const [a, setA] = useState('');
//   const [b, setB] = useState('');
//   const [c, setC] = useState('');
//   const [d, setD] = useState('');
//   const [correct_answer, setCorrect_answer] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const AddQuationData = {
//       question,
//       a,
//       b,
//       c,
//       d,
//       correct_answer,
//     };
//     AddMutation.mutate(AddQuationData);
//     console.log(AddQuationData);
//     // Reset form after submit
//     setQuestion('');
//     setA('');
//     setB('');
//     setC('');
//     setD('');
//     setCorrect_answer('');
//     handleClose();
//   };

//   const [open, setOpen] = useState(false);
//   const handleOpen = () => setOpen(true);
//   const handleClose = () => setOpen(false);

//   return (
//     <div>
//       <button
//         onClick={handleOpen}
//         className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white px-6 py-3 rounded-full shadow-lg transition transform hover:scale-105"
//       >
//         <FaPlus className="text-lg" />
//         Add Question
//       </button>
//       <Modal
//         open={open}
//         onClose={handleClose}
//         aria-labelledby="modal-modal-title"
//         aria-describedby="modal-modal-description"
//       >
//         <Box sx={style}>
//           <CgClose
//             onClick={handleClose}
//             className="absolute top-6 right-6 text-indigo-600 cursor-pointer hover:text-indigo-800 transition"
//             size={24}
//           />
//           <h1 className="text-center text-3xl font-bold mb-8 text-gray-900 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
//             Add New Question
//           </h1>
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <input
//               onChange={(e) => setQuestion(e.target.value)}
//               value={question}
//               className="w-full p-4 rounded-lg bg-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition shadow-sm"
//               type="text"
//               placeholder="Enter question"
//               required
//             />
//             <input
//               onChange={(e) => setA(e.target.value)}
//               value={a}
//               className="w-full p-4 rounded-lg bg-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition shadow-sm"
//               type="text"
//               placeholder="Option A"
//               required
//             />
//             <input
//               onChange={(e) => setB(e.target.value)}
//               value={b}
//               className="w-full p-4 rounded-lg bg-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition shadow-sm"
//               type="text"
//               placeholder="Option B"
//               required
//             />
//             <input
//               onChange={(e) => setC(e.target.value)}
//               value={c}
//               className="w-full p-4 rounded-lg bg-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition shadow-sm"
//               type="text"
//               placeholder="Option C"
//               required
//             />
//             <input
//               onChange={(e) => setD(e.target.value)}
//               value={d}
//               className="w-full p-4 rounded-lg bg-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition shadow-sm"
//               type="text"
//               placeholder="Option D"
//               required
//             />
//             <input
//               onChange={(e) => setCorrect_answer(e.target.value)}
//               value={correct_answer}
//               className="w-full p-4 rounded-lg bg-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition shadow-sm"
//               type="text"
//               placeholder="Correct Answer (a, b, c, or d)"
//               required
//             />
//             <button
//               type="submit"
//               className="w-full p-4 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold hover:from-indigo-600 hover:to-purple-600 transition transform hover:scale-105 shadow-lg"
//             >
//               Add Question
//             </button>
//           </form>
//         </Box>
//       </Modal>
//     </div>
//   );
// }