import React from 'react';
import { 
  BookOpen, GraduationCap, Users,Shield, 
  BarChart3, Zap, Calendar, Bell, BookMarked, UserCheck, Video, Settings,
  IndianRupee , Bus, FileText, ClipboardList, School, ChevronRight
} from 'lucide-react';

const Landing = () => {
  // const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Client logos that will scroll
  const clients = [
    { name: 'Google Education', logo: '🎓' },
    { name: 'Scratch', logo: '🎮' },
    { name: 'CodePen', logo: '💻' },
    { name: 'Khan Academy', logo: '📚' },
    { name: 'Google for Education', logo: '🎓' },
    { name: 'Scratch', logo: '🎮' },
    { name: 'CodePen', logo: '💻' },
  ];

  const exclusiveFeatures = [
    {
      icon: Shield,
      title: 'Super Admin',
      description: 'Take Full Control With All Features.',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: Users,
      title: 'Admin',
      description: 'Manage All Activities Almost All Features.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: GraduationCap,
      title: 'Teacher',
      description: 'Manage Students And Academy Activities.',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: IndianRupee ,
      title: 'Accountant',
      description: 'Trace Students Fees, Expenses all in one place.',
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      icon: UserCheck,
      title: 'Receptionist',
      description: 'Manage all Front Office related Activities.',
      color: 'bg-pink-100 text-pink-600'
    },
    {
      icon: BookOpen,
      title: 'Student',
      description: 'Collaborate with Teachers, Join Activities.',
      color: 'bg-indigo-100 text-indigo-600'
    },
    {
      icon: Users,
      title: 'Parents',
      description: 'Panel for Parents to Monitor Students\' Performance.',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: BookMarked,
      title: 'Librarian',
      description: 'Manage library books, cards, and issue records.',
      color: 'bg-teal-100 text-teal-600'
    },
    {
      icon: Bus,
      title: 'Transport',
      description: 'Manage School Buses, Routes and Attendance.',
      color: 'bg-cyan-100 text-cyan-600'
    },
    {
      icon: FileText,
      title: 'Exam Controller',
      description: 'Schedule Exams, Manage Results and Reports.',
      color: 'bg-red-100 text-red-600'
    },
    {
      icon: Video,
      title: 'Online Classes',
      description: 'Conduct virtual classes via Zoom/online platform for remote learning.',
      color: 'bg-violet-100 text-violet-600'
    },
    {
      icon: Settings,
      title: 'IT Support',
      description: 'Maintain Technical Support for School Systems.',
      color: 'bg-gray-100 text-gray-600'
    },
  ];

  const coreFeatures = [
    {
      icon: School,
      title: 'Classes & Sections',
      description: 'Create and manage multiple classes and sections with ease.',
      color: 'bg-purple-500'
    },
    {
      icon: BookOpen,
      title: 'Subjects',
      description: 'Add and organize different types of subjects for each class.',
      color: 'bg-pink-500'
    },
    {
      icon: BookMarked,
      title: 'Study Materials',
      description: 'Upload and distribute study resources directly to students.',
      color: 'bg-blue-500'
    },
    {
      icon: UserCheck,
      title: 'Attendance',
      description: 'Track daily attendance of students quickly and efficiently.',
      color: 'bg-purple-500'
    },
    {
      icon: Calendar,
      title: 'Class Timetable',
      description: 'Generate and manage class schedules seamlessly.',
      color: 'bg-purple-500'
    },
    {
      icon: Bell,
      title: 'Noticeboard',
      description: 'Publish important announcements via the noticeboard.',
      color: 'bg-purple-500'
    },
    {
      icon: ClipboardList,
      title: 'Homework',
      description: 'Assign, track, and manage homework tasks for students with deadlines and submission tracking.',
      color: 'bg-purple-500'
    },
    {
      icon: Video,
      title: 'Online Classes',
      description: 'Create unlimited live sessions for teachers and students to connect from anywhere',
      color: 'bg-purple-500'
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
     

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-10 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight px-2">
              The School Management System
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-3 sm:mb-4 font-semibold px-4">
              "Education & Learning Management System."
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              One application managing the whole school - reduce operational complexity, 
              increase transparency, and make data-driven decisions.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4">
              <button className="bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-green-700 transition flex items-center justify-center space-x-2 text-sm sm:text-base">
                <span>Start Free Trial</span>
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
              <button className="bg-white border-2 border-green-600 text-green-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-green-50 transition text-sm sm:text-base">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Hero Image/Illustration */}
          <div className="relative mt-8 sm:mt-12 md:mt-16">
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=600&fit=crop" 
                alt="School management dashboard" 
                className="rounded-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Offerings Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">Offerings</h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto px-4">
              Built specifically for institutes and training organizations, The School Management 
              covers every department end-to-end. No more juggling separate apps — keep admissions, 
              operations, finance, and automation under one roof.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {/* Smart Analytics */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 sm:p-8 hover:shadow-xl transition">
              <div className="bg-blue-600 w-12 h-12 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-4 sm:mb-6">
                <BarChart3 className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Smart Analytics</h3>
              <p className="text-sm sm:text-base text-gray-700">
                Track progress and performance with live dashboards & reports.
              </p>
            </div>

            {/* Automation */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 sm:p-8 hover:shadow-xl transition">
              <div className="bg-green-600 w-12 h-12 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-4 sm:mb-6">
                <Zap className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Automation</h3>
              <p className="text-sm sm:text-base text-gray-700">
                Save time with automated workflows and reminders.
              </p>
            </div>

            {/* Secure & Reliable */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 sm:p-8 hover:shadow-xl transition sm:col-span-2 lg:col-span-1">
              <div className="bg-purple-600 w-12 h-12 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-4 sm:mb-6">
                <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Secure & Reliable</h3>
              <p className="text-sm sm:text-base text-gray-700">
                Your data stays encrypted and always protected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Exclusive Features Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
              We Have Exclusive Features
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto px-4">
              School Management is all in one solution for educational institutes with different types of Users.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {exclusiveFeatures.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white rounded-lg p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-500"
              >
                <div className={`${feature.color} w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center mb-3 sm:mb-4`}>
                  <feature.icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <div className="flex justify-center mb-3 sm:mb-4 px-4">
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 sm:px-4 md:px-6 py-2 rounded-full text-[10px] sm:text-xs md:text-sm font-semibold text-center leading-tight">
                🚀 SPECIAL FEATURES & CORE MODULES PRO VERSION
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
              Why choose The School Management Plugin?
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto px-4">
              Smart features designed to make your school management easier, faster and more efficient.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {coreFeatures.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white rounded-lg p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-purple-500"
              >
                <div className={`${feature.color} w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-3 sm:mb-4`}>
                  <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Marquee Section */}
      <section className="py-10 sm:py-12 md:py-16 bg-gradient-to-r from-orange-50 to-pink-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-gray-900 mb-2">
           Our Clients
          </h2>
        </div>
        
        <div className="relative">
          <div className="flex animate-scroll">
            {[...clients, ...clients].map((client, index) => (
              <div 
                key={index} 
                className="flex-shrink-0 mx-3 sm:mx-4 md:mx-6 lg:mx-8 bg-white rounded-lg sm:rounded-xl shadow-md hover:shadow-lg transition-shadow p-4 sm:p-6 md:p-8 w-44 h-24 sm:w-52 sm:h-28 md:w-64 md:h-32 flex items-center justify-center border border-orange-200"
              >
                <div className="text-center">
                  <span className="text-2xl sm:text-3xl md:text-4xl mb-1 sm:mb-2 block">{client.logo}</span>
                  <p className="text-gray-700 font-semibold text-xs sm:text-sm">{client.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 px-4">
            Ready to Transform Your School Management?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Join thousands of schools worldwide using our platform to streamline operations and enhance learning.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4">
            <button className="bg-white text-green-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-gray-100 transition font-semibold text-sm sm:text-base">
              Start Free Trial
            </button>
            <button className="bg-transparent border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-white/10 transition font-semibold text-sm sm:text-base">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>

      {/* Add CSS for marquee animation */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }

        /* Smooth transitions for all interactive elements */
        * {
          -webkit-tap-highlight-color: transparent;
        }

        /* Better scrolling on mobile */
        html {
          scroll-behavior: smooth;
        }

        /* Prevent horizontal scroll */
        body {
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
};

export default Landing;