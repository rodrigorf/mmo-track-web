import React from 'react';
import { Gamepad2, Trophy, Coins, Users, Star, Zap, Target, Gift } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
                <Gamepad2 className="relative w-20 h-20 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Level Up Your
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent block">
                Gaming Journey
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Track your progress across all your favorite MMO games, earn rewards, and unlock achievements. 
              Turn your gaming passion into an epic adventure with gamified progression.
            </p>

            <div className="flex justify-center items-center">
              <a
                href="https://play.google.com/store/apps/details?id=com.example.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full text-lg transition-all duration-300 shadow-lg"
                style={{ minWidth: 220 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 512 512" fill="none">
                  <g>
                    <path d="M325.3 234.3L104.7 25.7C97.2 18.7 87.2 15.7 77.7 18.7C68.2 21.7 61 30.2 61 40.2V471.8C61 481.8 68.2 490.3 77.7 493.3C80.1 494.1 82.6 494.5 85 494.5C91.7 494.5 98.2 492.1 104.7 486.3L325.3 277.7L325.3 234.3Z" fill="#fff"/>
                    <path d="M349.7 256L390.2 215.5L120.2 25.7C116.2 23.1 111.7 21.7 107.2 21.7C104.7 21.7 102.2 22.1 99.7 22.9L349.7 256Z" fill="#A4C639"/>
                    <path d="M349.7 256L99.7 489.1C102.2 489.9 104.7 490.3 107.2 490.3C111.7 490.3 116.2 488.9 120.2 486.3L390.2 296.5L349.7 256Z" fill="#A4C639"/>
                    <path d="M451.7 239.7L400.2 208.1L359.7 248.6L400.2 289.1L451.7 257.5C460.2 252.3 460.2 244.1 451.7 239.7Z" fill="#fff"/>
                  </g>
                </svg>
                <span>Get it on Google Play</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Why Gamers Choose LevelTracker
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Experience the ultimate gaming companion that transforms how you track and celebrate your progress
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Target className="w-8 h-8" />}
              title="Track Progress"
              description="Monitor your levels across multiple MMO games in one unified dashboard"
              gradient="from-blue-500 to-cyan-500"
            />
            
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Earn XP & Rewards"
              description="Gain experience points and coins for every level up and milestone achieved"
              gradient="from-purple-500 to-pink-500"
            />
            
            <FeatureCard
              icon={<Gift className="w-8 h-8" />}
              title="Unlock Avatars"
              description="Spend your earned coins on exclusive avatar images and profile customizations"
              gradient="from-green-500 to-emerald-500"
            />
            
            <FeatureCard
              icon={<Trophy className="w-8 h-8" />}
              title="Achievements"
              description="Complete challenges and unlock special badges to showcase your gaming prowess"
              gradient="from-yellow-500 to-orange-500"
            />
          </div>
        </div>
      </div>

  {/* Stats Section removed: App not published yet */}

      {/* CTA Section */}
      <div className="py-24">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-sm rounded-3xl p-12 border border-purple-500/20">
            <Coins className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Gaming?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of gamers who are already leveling up their experience. 
              Start tracking, earning, and achieving more today.
            </p>
            <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full text-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25">
              Begin Your Adventure
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Gamepad2 className="w-8 h-8 text-purple-400" />
              <span className="text-2xl font-bold text-white">LevelTracker</span>
            </div>
            <p className="text-gray-400">
              © 2025 LevelTracker. Level up your gaming experience.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}

function FeatureCard({ icon, title, description, gradient }: FeatureCardProps) {
  return (
    <div className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 transition-all duration-300 hover:scale-105 hover:border-purple-500/50">
      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}

interface StatCardProps {
  number: string;
  label: string;
  icon: React.ReactNode;
}

function StatCard({ number, label, icon }: StatCardProps) {
  return (
    <div className="text-center">
      <div className="inline-flex p-4 rounded-full bg-white/10 backdrop-blur-sm mb-4">
        {icon}
      </div>
      <div className="text-4xl font-bold text-white mb-2">{number}</div>
      <div className="text-gray-400 text-lg">{label}</div>
    </div>
  );
}

export default App;