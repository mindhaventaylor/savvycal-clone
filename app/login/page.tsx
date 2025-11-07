import Link from 'next/link';
import { LoginForm } from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <Link href="/" className="flex justify-center">
            <span className="text-3xl font-bold text-blue-600">SavvyCal</span>
          </Link>
          <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
            Welcome back!
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your account to continue scheduling
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow-xl sm:rounded-lg sm:px-10 border border-gray-200">
            <LoginForm />
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 mb-2">
              Demo credentials: demo@savvycal.com / demo123
            </p>
            <p className="text-xs text-gray-500">
              Use these credentials to explore the application
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0">
          <img
            src="/images/dashboard_hero_4.jpg"
            alt="Professional Dashboard"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-blue-900 bg-opacity-20"></div>
        </div>
        
        {/* Overlay Content */}
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center text-white">
            <h3 className="text-4xl font-bold mb-4">
              Streamline your scheduling
            </h3>
            <p className="text-xl opacity-90 max-w-md">
              Join thousands of professionals who trust SavvyCal for seamless meeting coordination
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
