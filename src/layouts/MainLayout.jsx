import React from 'react';
import { Header } from '../components/organisms/Header';
import { Footer } from '../components/organisms/Footer';

export const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      
      <Footer/>
    </div>
  );
};
