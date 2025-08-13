import React from 'react';
import { Gamepad2, Shield, Lock, Eye, Trash2, Mail } from 'lucide-react';

function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
                <Shield className="relative w-16 h-16 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              Privacy Policy
            </h1>
            
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Your privacy is important to us. This policy explains how MMO Track collects, uses, and protects your data.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
          
          {/* Last Updated */}
          <div className="mb-8 text-center">
            <p className="text-gray-400">Last updated: August 12, 2025</p>
          </div>

          {/* Introduction */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Eye className="w-6 h-6 text-purple-400" />
              Introduction
            </h2>
            <p className="text-gray-300 leading-relaxed">
              MMO Track ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our mobile application. By using MMO Track, you agree to the collection and use of information in accordance with this policy.
            </p>
          </section>

          {/* Information We Collect */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Lock className="w-6 h-6 text-purple-400" />
              Information We Collect
            </h2>
            
            <div className="space-y-4">
              <div className="bg-gray-800/50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white mb-2">Account Information</h3>
                <p className="text-gray-300">
                  To use MMO Track, you must create an account by providing a username and password. This information is required to:
                </p>
                <ul className="mt-2 ml-4 text-gray-300 list-disc">
                  <li>Authenticate your access to the app</li>
                  <li>Save your gaming progress and achievements</li>
                  <li>Sync your data across devices</li>
                  <li>Provide personalized gaming experience</li>
                </ul>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white mb-2">Gaming Data</h3>
                <p className="text-gray-300">
                  We collect and store information about your gaming activities, including:
                </p>
                <ul className="mt-2 ml-4 text-gray-300 list-disc">
                  <li>Game progress and levels achieved</li>
                  <li>In-app rewards and coins earned</li>
                  <li>Achievements and badges unlocked</li>
                  <li>Avatar customizations and purchases</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Gamepad2 className="w-6 h-6 text-purple-400" />
              How We Use Your Information
            </h2>
            <p className="text-gray-300 mb-4">We use the collected information for the following purposes:</p>
            <ul className="ml-4 text-gray-300 list-disc space-y-2">
              <li>To provide and maintain our app functionality</li>
              <li>To authenticate users and secure accounts</li>
              <li>To track and display gaming progress</li>
              <li>To award rewards and manage in-app currency</li>
              <li>To improve our app features and user experience</li>
              <li>To provide customer support when needed</li>
            </ul>
          </section>

          {/* Data Security */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-purple-400" />
              Data Security
            </h2>
            <p className="text-gray-300 leading-relaxed">
              We implement industry-standard security measures to protect your personal information:
            </p>
            <ul className="mt-4 ml-4 text-gray-300 list-disc space-y-2">
              <li>All data transmission is encrypted using HTTPS protocols</li>
              <li>Passwords are securely hashed and never stored in plain text</li>
              <li>Access to user data is restricted to authorized personnel only</li>
              <li>Regular security audits and updates are performed</li>
            </ul>
          </section>

          {/* Data Sharing */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Data Sharing</h2>
            <p className="text-gray-300 leading-relaxed">
              We do not sell, trade, or share your personal information with third parties, except in the following limited circumstances:
            </p>
            <ul className="mt-4 ml-4 text-gray-300 list-disc space-y-2">
              <li>When required by law or legal process</li>
              <li>To protect our rights, property, or safety</li>
              <li>With your explicit consent</li>
              <li>With trusted service providers who assist in app operations (under strict confidentiality agreements)</li>
            </ul>
          </section>

          {/* Data Retention */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Data Retention & Deletion</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              We retain your account information and gaming data for as long as your account remains active. You have the right to:
            </p>
            <ul className="ml-4 text-gray-300 list-disc space-y-2">
              <li>Access your personal data</li>
              <li>Update or correct your information</li>
              <li>Request deletion of your account and associated data: <a href="https://docs.google.com/forms/d/e/1FAIpQLSeqIft98-YrgPrZ_yPPJ6yVsWHfJ2ilr_5SLF9mO8g5eLf4kA/viewform">here</a></li>
              <li>Export your gaming progress data</li>
            </ul>
          </section>

          {/* Account Deletion */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Trash2 className="w-6 h-6 text-purple-400" />
              Account Deletion
            </h2>
            <p className="text-gray-300 leading-relaxed">
              You can request account deletion at any time through the app settings or by contacting us directly. When you delete your account, we will permanently remove all your personal data, including your username, password, gaming progress, and achievements within 30 days of your request.
            </p>
          </section>

          {/* Children's Privacy */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Children's Privacy</h2>
            <p className="text-gray-300 leading-relaxed">
              MMO Track is not intended for users under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal data from a child under 13, we will take steps to delete such information promptly.
            </p>
          </section>

          {/* Changes to This Policy */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Changes to This Policy</h2>
            <p className="text-gray-300 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. Changes are effective immediately upon posting.
            </p>
          </section>

          {/* Contact Information */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Mail className="w-6 h-6 text-purple-400" />
              Contact Us
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <p className="text-white font-semibold">MMO Track Support</p>
              <p className="text-gray-300">Email: allkingsblogs@gmail.com</p>
            </div>
          </section>

          {/* Footer */}
          <div className="border-t border-gray-700 pt-6 text-center">
            <p className="text-gray-400">
              This Privacy Policy ensures MMO Track complies with Google Play Store requirements and industry standards for user data protection.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Gamepad2 className="w-8 h-8 text-purple-400" />
              <span className="text-2xl font-bold text-white">MMO Track</span>
            </div>
            <p className="text-gray-400">
              © 2025 MMO Track. Level up your mobile gaming experience.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Privacy;
