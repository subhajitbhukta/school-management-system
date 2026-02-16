import {
    GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin,
} from 'lucide-react';

const Footer = () => {
    return (
        <div>
            <footer className="bg-gray-900 text-white py-8 sm:py-10 md:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        <div className="sm:col-span-2 lg:col-span-1">
                            <div className="flex items-center space-x-2 mb-3 sm:mb-4">
                                <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
                                <span className="text-lg sm:text-xl font-bold">The School Management</span>
                            </div>
                            <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">
                                Complete school management solution for modern educational institutes.
                            </p>
                            <div className="flex space-x-3 sm:space-x-4">
                                <a href="#" className="text-gray-400 hover:text-white transition">
                                    <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition">
                                    <Twitter className="h-4 w-4 sm:h-5 sm:w-5" />
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition">
                                    <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition">
                                    <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
                                </a>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Products</h4>
                            <ul className="space-y-1.5 sm:space-y-2 text-gray-400 text-xs sm:text-sm">
                                <li><a href="#" className="hover:text-white transition">Features</a></li>
                                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition">Modules</a></li>
                                <li><a href="#" className="hover:text-white transition">Integrations</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Support</h4>
                            <ul className="space-y-1.5 sm:space-y-2 text-gray-400 text-xs sm:text-sm">
                                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Contact</h4>
                            <ul className="space-y-1.5 sm:space-y-2 text-gray-400 text-xs sm:text-sm">
                                <li className="flex items-center space-x-2">
                                    <Mail className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                                    <span className="break-all">support@schoolms.com</span>
                                </li>
                                <li className="flex items-center space-x-2">
                                    <Phone className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                                    <span>+1 (555) 123-4567</span>
                                </li>
                                <li className="flex items-start space-x-2">
                                    <MapPin className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0 mt-0.5" />
                                    <span>123 Education St, City</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-gray-400 text-xs sm:text-sm">
                        <p>Copyright © 2026
                            AFW The School Management System. All rights reserved</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Footer