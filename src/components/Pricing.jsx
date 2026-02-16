import React, { useState } from 'react';
import { 
  Check, Calendar, FileText, Users, BarChart3, X, 
  Shield, Cloud, HeadphonesIcon, Zap, BookOpen, GraduationCap,
  UserCheck, Video, Bell, ChevronDown, ChevronUp, IndianRupee,
  Download, Printer, Mail, Phone, MessageCircle, Star, Award,
  TrendingUp, Lock, Database, Smartphone, Globe, Settings
} from 'lucide-react';

const Pricing = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [billingCycle, ] = useState('yearly');

  const pricingSlabs = [
    {
      id: 'slab1',
      name: 'Slab 1',
      subtitle: 'Small Schools',
      badge: '≤500',
      students: 'Up to 500 Students',
      monthlyPerStudent: '4.00',
      yearlyPerStudent: '3.60',
      maxMonthly: '2,000',
      yearlyRange: '28,000 - 30,000',
      registrationCost: '24,000',
      resultCalculation: '₹2 × 500 × 2 = ₹2,000 - ₹6,000*',
      terms: '*if 3 terms, up to ₹12,000',
      note: 'yearly estimate based on max capacity, 2 exam cycles',
      color: 'from-blue-50 to-blue-100',
      badgeColor: 'bg-blue-900',
      borderColor: 'border-blue-500',
      recommended: false,
      features: [
        'Student Registration & Records',
        'Attendance Management',
        'Exam & Result Management',
        'Basic Reports & Analytics',
        'Email Notifications',
        'Mobile App Access',
        'Data Backup & Security',
        'Single Admin Account',
        'Standard Support (Email)'
      ]
    },
    {
      id: 'slab2',
      name: 'Slab 2',
      subtitle: 'Medium Schools',
      badge: '≤1000',
      students: 'Up to 1000 Students',
      monthlyPerStudent: '3.50',
      yearlyPerStudent: '3.15',
      maxMonthly: '3,500',
      yearlyRange: '46,000 - 49,000',
      registrationCost: '42,000',
      resultCalculation: '₹2 × 1000 × 2 = ₹4,000 - ₹8,000*',
      terms: '*3 terms add ₹2,000',
      note: 'volume discount - yearly estimate for 1000 students',
      color: 'from-teal-50 to-teal-100',
      badgeColor: 'bg-teal-900',
      borderColor: 'border-teal-500',
      recommended: true,
      features: [
        'All Slab 1 Features',
        'SMS Notifications',
        'Advanced Reports & Dashboards',
        'Teacher Portal',
        'Parent Portal',
        'Fee Management',
        'Priority Email Support',
        'Multiple Admin Accounts (up to 5)',
        'Timetable Management',
        'Library Management',
        'Homework Assignment'
      ]
    },
    {
      id: 'slab3',
      name: 'Slab 3',
      subtitle: 'Large Institutions',
      badge: '1500+',
      students: '1500+ Students',
      monthlyPerStudent: '3.00',
      yearlyPerStudent: '2.70',
      baseMonthly: '4,500',
      yearlyRange: '60,000 - 64,000',
      registrationCost: '54,000',
      resultCalculation: '₹2 × 1500 × 2 = ₹6,000 - ₹12,000*',
      terms: '*3 exam cycles = ₹16,000',
      note: 'large institution - estimate for 1500 students, 2 exam cycles',
      color: 'from-purple-50 to-purple-100',
      badgeColor: 'bg-purple-900',
      borderColor: 'border-purple-500',
      recommended: false,
      features: [
        'All Slab 2 Features',
        'Dedicated Account Manager',
        'Phone & WhatsApp Support',
        'Custom Reports Builder',
        'Online Classes Integration',
        'Transport Management',
        'Hostel Management',
        'HR & Payroll Module',
        'Unlimited Admin Accounts',
        'API Access',
        'White Label Option',
        'Custom Branding',
        'Priority Feature Requests'
      ]
    }
  ];

  const featureComparison = [
    {
      category: 'Core Features',
      items: [
        { name: 'Student Information System', slab1: true, slab2: true, slab3: true },
        { name: 'Attendance Tracking', slab1: true, slab2: true, slab3: true },
        { name: 'Exam & Result Management', slab1: true, slab2: true, slab3: true },
        { name: 'Report Cards Generation', slab1: true, slab2: true, slab3: true },
        { name: 'Teacher Portal', slab1: false, slab2: true, slab3: true },
        { name: 'Parent Portal', slab1: false, slab2: true, slab3: true },
        { name: 'Fee Management', slab1: false, slab2: true, slab3: true },
        { name: 'Library Management', slab1: false, slab2: true, slab3: true },
      ]
    },
    {
      category: 'Communication',
      items: [
        { name: 'Email Notifications', slab1: true, slab2: true, slab3: true },
        { name: 'SMS Notifications', slab1: false, slab2: true, slab3: true },
        { name: 'Push Notifications', slab1: false, slab2: true, slab3: true },
        { name: 'WhatsApp Integration', slab1: false, slab2: false, slab3: true },
        { name: 'In-App Messaging', slab1: false, slab2: true, slab3: true },
      ]
    },
    {
      category: 'Advanced Features',
      items: [
        { name: 'Timetable Management', slab1: false, slab2: true, slab3: true },
        { name: 'Online Classes', slab1: false, slab2: false, slab3: true },
        { name: 'Transport Management', slab1: false, slab2: false, slab3: true },
        { name: 'Hostel Management', slab1: false, slab2: false, slab3: true },
        { name: 'HR & Payroll', slab1: false, slab2: false, slab3: true },
        { name: 'Custom Reports Builder', slab1: false, slab2: false, slab3: true },
      ]
    },
    {
      category: 'Support & Services',
      items: [
        { name: 'Email Support', slab1: 'Standard', slab2: 'Priority', slab3: 'Priority' },
        { name: 'Phone Support', slab1: false, slab2: false, slab3: true },
        { name: 'Dedicated Account Manager', slab1: false, slab2: false, slab3: true },
        { name: 'Training & Onboarding', slab1: 'Basic', slab2: 'Standard', slab3: 'Premium' },
        { name: 'Response Time', slab1: '48 hours', slab2: '24 hours', slab3: '4 hours' },
      ]
    }
  ];

  const faqs = [
    {
      question: 'How is the pricing calculated?',
      answer: 'Our pricing is based on a per-student model with three slabs. You pay a monthly registration fee per student (₹4, ₹3.50, or ₹3 depending on your slab) plus a result preparation fee of ₹2 per student charged 2-3 times per year during exam cycles. This ensures you only pay for what you use.'
    },
    {
      question: 'What happens if my student count changes during the year?',
      answer: 'Your slab is determined by your maximum student count. If you grow beyond your current slab, we\'ll upgrade you to the next tier with better per-student rates. The pricing adjusts from the next billing cycle. If your count decreases, you can request a slab review at the end of the academic year.'
    },
    {
      question: 'Are there any setup or onboarding fees?',
      answer: 'No hidden charges! The pricing shown includes everything - setup, data migration from your existing system, comprehensive training for your staff, and ongoing support. You only pay the monthly per-student fee and exam result fees.'
    },
    {
      question: 'How is the result preparation fee charged?',
      answer: 'The ₹2 per student result fee is charged each time you conduct exams and need result processing - typically 2-3 times per academic year for terminal/semester exams. This covers marks entry, automated result calculation, report card generation, and digital distribution to parents.'
    },
    {
      question: 'Can I pay annually instead of monthly?',
      answer: 'Yes! Annual payment is available with a 10% discount on the monthly per-student fee. For example, Slab 1 would be ₹3.60 per student/month instead of ₹4.00. Contact our sales team for annual pricing and invoicing options.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept multiple payment methods: Bank Transfer/NEFT/RTGS, UPI, Credit/Debit Cards, Net Banking, and Cheque. For institutional clients, we also offer invoice-based billing with 30-day payment terms.'
    },
    {
      question: 'Is there a free trial available?',
      answer: 'Yes! We offer a 14-day free trial with full access to all features in your chosen slab. You can upload sample data, test all modules, and train your staff. No credit card required to start the trial.'
    },
    {
      question: 'What about data security and backup?',
      answer: 'Your data security is our top priority. All data is encrypted (AES-256) both in transit and at rest, stored on secure AWS cloud servers with daily automated backups. We maintain multiple backup copies and comply with data protection regulations. We guarantee 99.9% uptime with our SLA.'
    },
    {
      question: 'Can I cancel or downgrade my plan?',
      answer: 'Yes, you can cancel or downgrade at any time. For monthly plans, changes take effect from the next billing cycle. For annual plans, we offer prorated refunds for unused months. We recommend discussing your needs with our team to find the best solution.'
    },
    {
      question: 'Do you provide training and support?',
      answer: 'Absolutely! All plans include initial training. Slab 1 gets video tutorials and email support, Slab 2 gets online live training sessions, and Slab 3 gets on-site training if needed. Ongoing support is available via email, phone (Slab 3), and our comprehensive help center.'
    }
  ];

  const testimonials = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Principal',
      school: 'Delhi Public School, Bangalore',
      rating: 5,
      text: 'We migrated from manual records to this system 2 years ago. The difference is phenomenal! Result processing that used to take 2 weeks now takes 2 days. The parent portal has reduced queries by 70%. Worth every rupee!',
      slab: 'Slab 3'
    },
    {
      name: 'Priya Sharma',
      role: 'Administrator',
      school: 'St. Mary\'s School, Pune',
      rating: 5,
      text: 'The fee management module has been a game-changer. We can track payments in real-time, send automated reminders, and generate financial reports instantly. The ROI was clear within 3 months.',
      slab: 'Slab 2'
    },
    {
      name: 'Mohammed Yaseen',
      role: 'Director',
      school: 'Green Valley Academy, Hyderabad',
      rating: 5,
      text: 'As a growing school, we started with Slab 1 and upgraded to Slab 2 seamlessly. The migration was smooth, no data loss. The parent communication features have improved our parent engagement significantly.',
      slab: 'Slab 1 → Slab 2'
    }
  ];

  const additionalServices = [
    {
      icon: Settings,
      name: 'Custom Module Development',
      price: 'Starting from ₹50,000',
      description: 'Need a specific feature unique to your institution? We can develop custom modules tailored to your exact requirements.',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      icon: Database,
      name: 'Data Migration Service',
      price: '₹15,000 - ₹40,000',
      description: 'Professional migration of your existing data from spreadsheets, legacy systems, or other school management software.',
      color: 'bg-green-50 text-green-600'
    },
    {
      icon: Users,
      name: 'On-site Training',
      price: '₹10,000/day',
      description: 'Comprehensive hands-on training for your staff at your institution premises. Includes training materials and certificates.',
      color: 'bg-purple-50 text-purple-600'
    },
    {
      icon: Award,
      name: 'White Label Solution',
      price: 'Custom Quote',
      description: 'Get the platform branded with your school name, logo, colors, and domain. Perfect for school chains and franchises.',
      color: 'bg-orange-50 text-orange-600'
    }
  ];

  // const whyChooseUs = [
  //   {
  //     icon: Shield,
  //     title: 'Bank-Grade Security',
  //     description: 'AES-256 encryption, SOC 2 compliance, and regular security audits to keep your data safe.'
  //   },
  //   {
  //     icon: Cloud,
  //     title: '99.9% Uptime',
  //     description: 'Reliable cloud infrastructure with automatic failover and 24/7 monitoring.'
  //   },
  //   {
  //     icon: Smartphone,
  //     title: 'Mobile First',
  //     description: 'Native mobile apps for iOS and Android. Manage your school on the go.'
  //   },
  //   {
  //     icon: TrendingUp,
  //     title: 'Scalable',
  //     description: 'Grows with your institution. Easily upgrade as your student count increases.'
  //   },
  //   {
  //     icon: HeadphonesIcon,
  //     title: 'Expert Support',
  //     description: 'Dedicated support team with average response time of 2 hours.'
  //   },
  //   {
  //     icon: Globe,
  //     title: 'Regular Updates',
  //     description: 'Free feature updates, bug fixes, and improvements every month.'
  //   }
  // ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      
      {/* Top Bar */}
      {/* <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-2 sm:py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm gap-2">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4">
            <div className="flex items-center space-x-1">
              <Phone className="h-3 w-3" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail className="h-3 w-3" />
              <span>sales@schoolms.com</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle className="h-3 w-3" />
              <span>WhatsApp: +91 98765 43211</span>
            </div>
          </div>
          <div>
            <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-full font-semibold text-xs sm:text-sm">
              🎉 Get 20% Off on Annual Plans!
            </span>
          </div>
        </div>
      </div> */}

      <div className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {pricingSlabs.map((slab, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 ${
                  slab.recommended ? 'ring-4 ring-teal-500 lg:scale-105 lg:z-10' : ''
                }`}
              >
                {/* Recommended Badge */}
                {slab.recommended && (
                  <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white text-center py-2 px-4 text-xs sm:text-sm font-bold">
                    ⭐ MOST POPULAR - BEST VALUE
                  </div>
                )}

                {/* Card Header */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{slab.name}</h2>
                      <p className="text-sm text-gray-600">{slab.subtitle}</p>
                    </div>
                    <span className={`${slab.badgeColor} text-white px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap`}>
                      {slab.badge}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 mb-2 text-purple-600 text-sm">
                    <Users className="h-4 w-4" />
                    <span className="font-semibold">{slab.students}</span>
                  </div>

                  {/* Registration Info */}
                  <div className="flex items-center space-x-2 mb-4 text-gray-600 text-sm">
                    <FileText className="h-4 w-4" />
                    <span>registration & record keeping</span>
                  </div>

                  {/* Monthly Cost */}
                  <div className="mb-6">
                    <div className="flex items-baseline mb-2">
                      <IndianRupee className="h-6 w-6 text-gray-900 mr-1 flex-shrink-0" />
                      <span className="text-4xl sm:text-5xl font-bold text-gray-900">
                        {billingCycle === 'yearly' ? slab.yearlyPerStudent : slab.monthlyPerStudent}
                      </span>
                      <span className="text-gray-500 ml-2 text-sm">/student/month</span>
                    </div>
                    {billingCycle === 'yearly' && (
                      <div className="text-xs text-green-600 font-medium mb-1">
                        Save ₹{(parseFloat(slab.monthlyPerStudent) - parseFloat(slab.yearlyPerStudent)).toFixed(2)}/student/month
                      </div>
                    )}
                    <div className="text-xs text-gray-500">
                      {slab.maxMonthly ? `max monthly: ₹${slab.maxMonthly}` : `base monthly (1500): ₹${slab.baseMonthly}`}
                    </div>
                  </div>

                  {/* Yearly Cost Box */}
                  <div className={`bg-gradient-to-r ${slab.color} border-l-4 ${slab.borderColor} rounded-lg p-4 mb-6`}>
                    <div className="flex items-center space-x-2 mb-2">
                      <Calendar className="h-4 w-4 text-gray-700" />
                      <span className="text-xs sm:text-sm font-semibold text-gray-900">YEARLY APPROXIMATE COST</span>
                    </div>
                    <div className="flex items-baseline mb-3">
                      <IndianRupee className="h-5 w-5 text-gray-900 mr-1 flex-shrink-0" />
                      <span className="text-2xl sm:text-3xl font-bold text-gray-900">{slab.yearlyRange}</span>
                    </div>
                    <div className="text-xs text-gray-700 space-y-1">
                      <div>• registration (12 mo): ₹{slab.registrationCost}</div>
                      <div>• result (2x): {slab.resultCalculation}</div>
                      <div className="text-gray-600 italic">{slab.terms}</div>
                    </div>
                  </div>

                  {/* Marks Input Section */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <div className="flex items-center space-x-2 mb-3">
                      <BarChart3 className="h-4 w-4 text-gray-700" />
                      <span className="text-sm font-semibold text-gray-900">Marks input & result</span>
                    </div>
                    <div className="flex items-baseline mb-2">
                      <IndianRupee className="h-4 w-4 text-gray-900 mr-1 flex-shrink-0" />
                      <span className="text-lg font-bold text-gray-900">2.00</span>
                      <span className="text-sm font-normal text-gray-600 ml-2">per student</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-600">
                      <Calendar className="h-3 w-3" />
                      <span>2-3 times per year (terminal/semester)</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3 text-sm">What's Included:</h4>
                    <ul className="space-y-2">
                      {slab.features.slice(0, 5).map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm">
                          <Check className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                      {slab.features.length > 5 && (
                        <li className="text-xs text-blue-600 font-medium">
                          + {slab.features.length - 5} more features
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <button className={`w-full py-3 px-4 rounded-lg font-semibold transition text-sm sm:text-base ${
                    slab.recommended 
                      ? 'bg-teal-600 text-white hover:bg-teal-700' 
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}>
                    Start Free Trial
                  </button>

                  {/* Note */}
                  <div className="flex items-start space-x-2 text-xs text-gray-500 bg-yellow-50 p-3 rounded-lg border border-yellow-100 mt-4">
                    <span className="text-yellow-600 flex-shrink-0">⚠️</span>
                    <span>{slab.note}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Rest of the component continues with yearly summary, comparison table, why choose us, testimonials, additional services, FAQs, etc. */}
          {/* I'll continue in the next part due to character limits */}

          {/* Yearly Approximation Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-12">
            <div className="flex items-center space-x-3 mb-6">
              <Calendar className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                YEARLY APPROXIMATION — SLAB WISE
              </h3>
            </div>

            <div className="space-y-3 text-sm sm:text-base">
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                <span className="font-bold text-gray-900">Slab 1 (≤500):</span>
                <span className="text-gray-700 ml-2">
                  ₹4 × 500 × 12 = ₹24,000 + result ₹2 × 500 × 2 = ₹2,000 → 
                  <strong className="text-blue-700"> ~₹26,000 – 30,000</strong>
                </span>
              </div>

              <div className="bg-teal-50 border-l-4 border-teal-500 p-4 rounded">
                <span className="font-bold text-gray-900">Slab 2 (≤1000):</span>
                <span className="text-gray-700 ml-2">
                  ₹3.5 × 1000 × 12 = ₹42,000 + result ₹2 × 1000 × 2 = ₹4,000 → 
                  <strong className="text-teal-700"> ~₹46,000 – 50,000</strong>
                </span>
              </div>

              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                <span className="font-bold text-gray-900">Slab 3 (1500+):</span>
                <span className="text-gray-700 ml-2">
                  ₹3 × 1500 × 12 = ₹54,000 + result ₹2 × 1500 × 2 = ₹6,000 → 
                  <strong className="text-purple-700"> ~₹60,000 – 66,000</strong>
                </span>
              </div>
            </div>

            <div className="mt-4 text-xs sm:text-sm text-gray-500 italic">
              * result charged 2-3 times/year; shown with 2 cycles (minimum). 3 cycles add ~ ₹1,000 (slab1) to ₹6,000 (slab3).
            </div>
          </div>

          {/* Feature Comparison Table */}
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Detailed Feature Comparison</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Features</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900">Slab 1</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900 bg-teal-50">Slab 2</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-900">Slab 3</th>
                  </tr>
                </thead>
                <tbody>
                  {featureComparison.map((category, catIdx) => (
                    <React.Fragment key={catIdx}>
                      <tr className="bg-gray-50">
                        <td colSpan="4" className="py-3 px-4 font-bold text-gray-900">{category.category}</td>
                      </tr>
                      {category.items.map((item, itemIdx) => (
                        <tr key={itemIdx} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-gray-700">{item.name}</td>
                          <td className="py-3 px-4 text-center">
                            {item.slab1 === true ? (
                              <Check className="h-5 w-5 text-green-600 mx-auto" />
                            ) : item.slab1 === false ? (
                              <X className="h-5 w-5 text-gray-300 mx-auto" />
                            ) : (
                              <span className="text-gray-600">{item.slab1}</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-center bg-teal-50">
                            {item.slab2 === true ? (
                              <Check className="h-5 w-5 text-green-600 mx-auto" />
                            ) : item.slab2 === false ? (
                              <X className="h-5 w-5 text-gray-300 mx-auto" />
                            ) : (
                              <span className="text-gray-600">{item.slab2}</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-center">
                            {item.slab3 === true ? (
                              <Check className="h-5 w-5 text-green-600 mx-auto" />
                            ) : item.slab3 === false ? (
                              <X className="h-5 w-5 text-gray-300 mx-auto" />
                            ) : (
                              <span className="text-gray-600">{item.slab3}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Why Choose Us */}
          {/* <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-xl shadow-lg p-6 sm:p-8 mb-12 text-white">
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Why Choose Our Platform?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-white/10 p-3 rounded-lg flex-shrink-0">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-white/80">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div> */}

          {/* Testimonials */}
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">What Our Clients Say</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="flex items-center mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-xs text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-gray-500">{testimonial.school}</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                      {testimonial.slab}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Services */}
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">Additional Services</h3>
            <p className="text-center text-gray-600 mb-8">Optional add-ons to enhance your experience</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {additionalServices.map((service, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                  <div className={`${service.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{service.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{service.description}</p>
                  <p className="font-bold text-green-600">{service.price}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Frequently Asked Questions</h3>
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex justify-between items-center p-4 text-left hover:bg-gray-50 transition"
                  >
                    <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                    {openFaq === index ? (
                      <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="px-4 pb-4 text-gray-700 text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl shadow-xl p-8 sm:p-12 text-center text-white mt-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-lg mb-6 text-white/90">Start your 14-day free trial today. No credit card required.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition">
                Start Free Trial
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition">
                Schedule a Demo
              </button>
            </div>
            <p className="text-sm text-white/80 mt-4">Questions? Call us at +91 98765 43210 or email sales@schoolms.com</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Pricing;