import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-bold text-blue-600">
                SavvyCal
              </Link>
              <div className="hidden md:flex space-x-6">
                <Link href="#features" className="text-gray-700 hover:text-blue-600">Features</Link>
                <Link href="/pricing" className="text-gray-700 hover:text-blue-600">Pricing</Link>
                <Link href="#" className="text-gray-700 hover:text-blue-600">What's New</Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/register">
                <Button>Sign up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Scheduling that feels like magic
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                SavvyCal makes it easy for both parties to find the best time to meet—in seconds, not hours.
                Stop sending times back and forth. Let your recipients pick a time that works for both of you.
              </p>
              <div className="flex justify-center lg:justify-start space-x-4">
                <Link href="/register">
                  <Button size="lg">Get Started Free</Button>
                </Link>
                <Button size="lg" variant="outline">Watch Demo</Button>
              </div>
              <p className="text-sm text-gray-500 mt-4">No credit card required - 14-day free trial</p>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <img
                  src="/images/dashboard_hero_1.jpeg"
                  alt="SavvyCal Dashboard Interface"
                  className="w-full h-auto rounded-lg shadow-2xl"
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-blue-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Scheduling Experience Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                A better scheduling experience
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Built for teams and individuals who want to provide a modern scheduling experience
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Scheduling</h3>
                    <p className="text-gray-600">
                      Let your recipients overlay their calendar on top of yours to find the best time to meet.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/calendar_interface_7.png"
                alt="Calendar Interface"
                className="w-full h-auto rounded-lg shadow-xl"
                loading="lazy"
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Smart Scheduling</h3>
              <p className="text-gray-600">
                Let your recipients overlay their calendar on top of yours to find the best time to meet.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Team Scheduling</h3>
              <p className="text-gray-600">
                Schedule meetings with multiple team members using collective, round robin, or group scheduling.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Powerful Analytics</h3>
              <p className="text-gray-600">
                Track booking rates, popular times, and gain insights into your scheduling patterns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Everything you need to schedule smarter
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Multiple Calendars</h3>
              <p className="text-gray-600 mb-4">
                Connect Google Calendar, Outlook, iCloud, and more. Check availability across all calendars.
              </p>
              <Link href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                Read more
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Meeting Polls</h3>
              <p className="text-gray-600 mb-4">
                Let attendees vote on their preferred meeting times. Perfect for group scheduling.
              </p>
              <Link href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                Read more
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Availability Preferences</h3>
              <p className="text-gray-600 mb-4">
                Set buffers between meetings, limit daily meetings, and define preferred time slots.
              </p>
              <Link href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                Read more
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Custom Branding</h3>
              <p className="text-gray-600 mb-4">
                Add your logo, customize colors, and use your own domain for a professional look.
              </p>
              <Link href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                Read more
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Team Scheduling Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative">
              <img
                src="/images/team_features_7.jpg"
                alt="Team Collaboration"
                className="w-full h-auto rounded-lg shadow-xl"
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Built for teams of all sizes
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Multiple scheduling modes to fit your team's workflow
              </p>
              <div className="grid grid-cols-1 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Collective</h3>
                  <p className="text-gray-700 mb-3">
                    Schedule when all team members are available at the same time.
                  </p>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Group meetings</li>
                    <li>• Team interviews</li>
                    <li>• All-hands discussions</li>
                  </ul>
                </div>

                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Round Robin</h3>
                  <p className="text-gray-700 mb-3">
                    Distribute meetings evenly among team members.
                  </p>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Sales calls</li>
                    <li>• Support sessions</li>
                    <li>• Fair distribution</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-blue-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Collective</h3>
              <p className="text-gray-700 mb-4">
                Schedule when all team members are available at the same time.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>Group meetings</li>
                <li>Team interviews</li>
                <li>All-hands discussions</li>
              </ul>
            </div>

            <div className="bg-green-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Round Robin</h3>
              <p className="text-gray-700 mb-4">
                Distribute meetings evenly among team members.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>Sales calls</li>
                <li>Support sessions</li>
                <li>Fair distribution</li>
              </ul>
            </div>

            <div className="bg-purple-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Group</h3>
              <p className="text-gray-700 mb-4">
                Allow multiple people to book the same time slot.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>Workshops</li>
                <li>Webinars</li>
                <li>Training sessions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Meeting Spaces Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Professional meeting spaces
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Whether it's virtual or in-person, create the perfect environment for productive meetings
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Virtual Meetings</h3>
                    <p className="text-gray-600">
                      Automatic Zoom, Google Meet, or Teams links for seamless virtual collaboration.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Room Booking</h3>
                    <p className="text-gray-600">
                      Integrate with popular calendar systems and room booking platforms.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/meeting_rooms_1.jpg"
                alt="Professional Meeting Room"
                className="w-full h-auto rounded-lg shadow-xl"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to simplify your scheduling?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of professionals who trust SavvyCal for their scheduling needs.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
              Start Free Trial
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-4">SavvyCal</h3>
              <p className="text-gray-400 text-sm">
                Modern scheduling for busy professionals.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white">Integrations</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white">About</Link></li>
                <li><Link href="#" className="hover:text-white">Blog</Link></li>
                <li><Link href="#" className="hover:text-white">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white">Help Center</Link></li>
                <li><Link href="#" className="hover:text-white">Contact</Link></li>
                <li><Link href="#" className="hover:text-white">Privacy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            2025 SavvyCal. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
