"use client";
import React from "react";

export default function Home() {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const openModal = () => {
    dialogRef.current?.showModal();
  };
  const closeModal = () => {
    dialogRef.current?.close();
  };
  return (
    <>
      <header className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-16 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold max-w-4xl mx-auto">
          Welcome to a fully accessible modal system.
        </h1>
      </header>
      <section className="flex items-center justify-center min-h-[60vh] px-6">
        <button
          onClick={openModal}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
        >
          Open Modal
        </button>
      </section>
      <dialog
        ref={dialogRef}
        className="backdrop:bg-black/20 rounded-2xl shadow-2xl p-0  max-w-md w-full border-0 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
      >
        <form method="dialog" className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Modal Title</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            This is a fully accessible modal dialog.
          </p>
          <button
            onClick={closeModal}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-gray-300"
          >
            Close
          </button>
        </form>
      </dialog>
    </>
  );
}
