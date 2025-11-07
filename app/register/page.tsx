import Link from 'next/link';
import { RegisterForm } from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <Link href="/" className="flex justify-center">
            <span className="text-3xl font-bold text-blue-600">SavvyCal</span>
          </Link>
          <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
            Get started today!
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Create your account and start scheduling smarter
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow-xl sm:rounded-lg sm:px-10 border border-gray-200">
            <RegisterForm />
          </div>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0">
          <img
            src="/images/team_features_2.jpg"
            alt="Team Collaboration"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-green-900 bg-opacity-20"></div>
        </div>
        
        {/* Overlay Content */}
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center text-white">
            <h3 className="text-4xl font-bold mb-4">
              Join the future of scheduling
            </h3>
            <p className="text-xl opacity-90 max-w-md mb-6">
              Experience the magic of seamless meeting coordination with intelligent scheduling tools
            </p>
            <div className="flex justify-center space-x-8 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold">10K+</div>
                <div className="opacity-80">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">99%</div>
                <div className="opacity-80">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">24/7</div>
                <div className="opacity-80">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
