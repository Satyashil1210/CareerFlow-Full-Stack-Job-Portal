import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-[#6A38C2] via-[#F83002] to-orange-400 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                J
              </div>
              <h2 className="text-xl font-bold tracking-tight">
                Job<span className="text-[#F83002]">Portal</span>
              </h2>
            </div>
            <p className="text-sm text-gray-400 max-w-xs">
              Helping students and recruiters connect faster with a smooth
              hiring workflow and career-focused features.
            </p>
            <p className="text-sm text-gray-500 mt-3">
              Crafted with care by{" "}
              <span className="font-semibold text-gray-200">
                Satyashil Gaur
              </span>
              .
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wide uppercase mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/jobs" className="hover:text-white transition-colors">
                  Browse Jobs
                </a>
              </li>
              <li>
                <a
                  href="/browse"
                  className="hover:text-white transition-colors"
                >
                  Top Companies
                </a>
              </li>
              <li>
                <a
                  href="/profile"
                  className="hover:text-white transition-colors"
                >
                  Your Profile
                </a>
              </li>
            </ul>
          </div>

          {/* Social + contact */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 tracking-wide uppercase mb-3">
              Stay Connected
            </h3>
            <p className="text-sm text-gray-400 mb-3">
              For collaborations, ideas or feedback, feel free to connect.
            </p>
            <p className="text-sm text-gray-300 mb-4">
              Email:{" "}
              <a
                href="mailto:satyashilgaur@example.com"
                className="hover:text-[#F83002] underline underline-offset-4"
              >
                satyashilgaur@example.com
              </a>
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <a
                href="https://facebook.com"
                className="hover:text-white transition-colors"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24h11.495v-9.294H9.692v-3.62h3.128V8.413c0-3.1 1.893-4.79 4.659-4.79 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.313h3.587l-.467 3.62h-3.12V24h6.116C23.407 24 24 23.407 24 22.676V1.325C24 .593 23.407 0 22.675 0z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                className="hover:text-white transition-colors"
                aria-label="Twitter"
                target="_blank"
                rel="noreferrer"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557a9.83 9.83 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724 9.864 9.864 0 0 1-3.127 1.195 4.918 4.918 0 0 0-8.384 4.482A13.957 13.957 0 0 1 1.671 3.149a4.916 4.916 0 0 0 1.523 6.574 4.903 4.903 0 0 1-2.228-.616v.06a4.919 4.919 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.224.084 4.93 4.93 0 0 0 4.6 3.419A9.867 9.867 0 0 1 0 21.542 13.945 13.945 0 0 0 7.548 23.75c9.056 0 14.01-7.512 14.01-14.01 0-.213-.005-.425-.014-.636A10.01 10.01 0 0 0 24 4.557z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                className="hover:text-white transition-colors"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452H16.86v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.137 1.448-2.137 2.944v5.662H9.285V9.75h3.453v1.467h.05c.48-.911 1.653-1.871 3.403-1.871 3.637 0 4.3 2.393 4.3 5.504v5.602zM5.337 8.288c-1.106 0-2.002-.896-2.002-2.002a2.003 2.003 0 1 1 4.006 0c0 1.106-.897 2.002-2.004 2.002zM7.119 20.452H3.553V9.75h3.566v10.702zM22.225 0H1.771C.792 0 0 .79 0 1.767v20.466C0 23.21.792 24 1.771 24h20.451C23.204 24 24 23.21 24 22.233V1.767C24 .79 23.204 0 22.225 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* bottom line */}
        <div className="mt-8 border-t border-gray-800 pt-4 text-center text-xs text-gray-500">
          © {year} JobPortal · All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
