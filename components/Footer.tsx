import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 py-12 text-center select-none">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between max-w-5xl text-gray-500 text-xs tracking-widest font-mono">
        <p className="mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} ANCHAL KUMAR SHRIVASTAV. ALL RIGHTS RESERVED.
        </p>
        <p className="text-gray-600">
          DESIGNED & ENGINEERED FOR THE FUTURE.
        </p>
      </div>
    </footer>
  );
};

export default Footer;