import {Mail, MapPin, Clock } from 'lucide-react';
import {
    FaLinkedin,
    FaTwitter,
    FaFacebookF,
    FaInstagram,
    FaYoutube,
} from "react-icons/fa";
const Contact = () => {
    const contactInfo = [
        {
            icon: MapPin,
            title: 'Address',
            details: ['Heavy Haul Institute, DFCCIL, Complex', 'Sector 145, Noida, Uttar Pradesh 201306']
        },
        
        {
            icon: Mail,
            title: 'Email',
            details: ['heavyhaulinstitutenoida@gmail.com', 'chhrrd.research@gmail.com']
        },
        {
            icon: Clock,
            title: 'Business Hours',
            details: ['Mon-Fri: 9:30 AM - 6 PM', 'Sat: 10 AM - 2 PM']
        }
    ];

    const socialLinks = [
        {
            name: "Facebook",
            icon: FaFacebookF,
            color: "bg-blue-700 hover:bg-blue-800",
            url: "https://www.facebook.com/HHI.Noida/",
        },
        {
            name: "Twitter",
            icon: FaTwitter,
            color: "bg-sky-500 hover:bg-sky-600",
            url: "https://www.x.com/hhi_noida/",
        },
        
        {
            name: "Instagram",
            icon: FaInstagram,
            color: "bg-pink-600 hover:bg-pink-700",
            url: "https://www.instagram.com/hhi_noida/",
        },
        {
            name: "LinkedIn",
            icon: FaLinkedin,
            color: "bg-blue-600 hover:bg-blue-700",
            url: "https://in.linkedin.com/in/heavy-haul-institute-noida",
        },
        {
            name: "YouTube",
            icon: FaYoutube,
            color: "bg-red-600 hover:bg-red-700",
            url: "https://www.youtube.com/@HHI_Noida",
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Banner Section */}
            <div
                className="relative py-15 text-white h-60 md:h-60 overflow-hidden bg-cover bg-center"
                style={{
                    backgroundImage: `url(/gallery/inner_banner.png)`,
                }}
            >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-blue-900/20"></div>

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
                            Get In Touch
                        </h1>
{/* 
                        <p className="text-blue-100 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                            Have questions? We'd love to hear from you. Reach out to us and we'll
                            get back to you as soon as possible.
                        </p> */}
                    </div>
                </div>
            </div>

            {/* Contact Info Section */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">

                {/* Contact Info Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {contactInfo.map((info, index) => {
                        const Icon = info.icon;
                        return (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-300"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2.5 bg-blue-50 rounded-lg">
                                        <Icon className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <h3 className="font-semibold text-gray-900 text-lg">{info.title}</h3>
                                </div>
                                <div className="space-y-2">
                                    {info.details.map((detail, i) => (
                                        <p key={i} className="text-gray-600 text-sm leading-relaxed">{detail}</p>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Map Section */}
                <div className="mb-16">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Find Us on the Map</h2>
                    <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.1564468390807!2d77.45310167613319!3d28.47483479122327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce9962e9cd8f7%3A0xd7cd622a61613ebd!2sHeavy%20haul%20institute%20DFCCIL%2C%20Noida!5e0!3m2!1sen!2sin!4v1782217073976!5m2!1sen!2sin"
                            width="100%" height="650" style={{ border: "0" }} allowFullScreen loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                </div>

                {/* Social Links Section */}
                <div className="bg-gradient-to-r hidden from-gray-50 to-gray-100 rounded-2xl p-8 sm:p-12 text-center border border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Connect With Us</h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-sm sm:text-base">
                        Follow us on social media for updates and news.
                    </p>
                    <div className="flex justify-center flex-wrap gap-4">
                        {socialLinks.map((social) => {
                            const Icon = social.icon;

                            return (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`w-10 h-10 rounded-full flex items-center justify-center text-white transition ${social.color}`}
                                >
                                    <Icon size={20} />
                                </a>
                            );
                        })}
                    </div>
                </div>
            </div>

        </div>
    );
}


export default Contact;