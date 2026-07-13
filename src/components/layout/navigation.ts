import {
    Home,
    Info,
    BadgeCheck,
    Award,
    User,
    FileText,
    Presentation,
    Users,
    Handshake,
    Building,
    Calendar,
    Globe,
    School,
    Box,
    Hammer,
    Zap,
    Route,
    Book,
    Computer,
    Bed,
    Utensils,
    Dumbbell,
    BookOpen,
    Newspaper,
    ScrollText,
    Settings,
    Shield,
    Phone,
    Bell,
} from "lucide-react";
import { FaBasketballBall, FaBook, FaChess, FaFilm, FaSpa, FaTableTennis } from "react-icons/fa";
import { GiShuttlecock, GiCricketBat } from "react-icons/gi";

export interface NavItem {
    id: string;
    title: string;
    href?: string;
    icon?: any;
    label?: string;
    children?: NavItem[];
}

export const navigation: NavItem[] = [
    {
        id: "home",
        title: "Home",
        href: "/",
        icon: Home,
    },

    {
        id: "under",

        title: "Under CHHRR&D",

        children: [
            {
                id: "about",

                title: "About CHHRR&D",

                href: "/About",

                icon: Info,
            },

            {
                id: "quality",

                title: "Vision, mission & quality policy",

                href: "/Quality",

                icon: BadgeCheck,
            },

            {
                id: "ncvet",

                title: "NCVET Accreditation",

                href: "/Ncvet",

                icon: Award,
            },

            {
                id: "president",

                title: "President's Message",

                href: "/President",

                icon: User,
            },
            {
                id: "governing",

                title: "Governing Council",

                href: "/ComingSoon",

                icon: User,
            },

            {
                id: "brochure",

                title: "Brochure",

                href: "/ComingSoon",

                icon: FileText,
            },



            {
                id: "methodology",

                title: "Training Methodology",

                href: "/Training",

                icon: Presentation,
            },

            {
                id: "faculty",

                title: "Faculty",

                href: "/ComingSoon",

                icon: Users,
            },

            {
                id: "mou",

                title: "MOU",

                href: "/ComingSoon",

                icon: Handshake,
            },

        ],
    },

    {
        id: "programs",

        title: "Programs",

        children: [
            {
                id: "calendar",

                title: "Training Calendar",

                href: "/ComingSoon",

                icon: Calendar,
            },

            {
                id: "internal",

                title: "Internal Programs",

                href: "/ComingSoon",

                icon: Building,
            },

            {
                id: "external",

                title: "External Programs",

                href: "/ComingSoon",

                icon: Globe,
            },
        ],
    },

    {
        id: "infrastructure",

        title: "Infrastructure",

        children: [
            {
                id: "classroom",

                title: "Classrooms",

                href: "/ComingSoon",

                icon: School,
            },

            {
                id: "model-room",

                title: "Model Room",

                icon: Box,

                children: [
                    {
                        id: "civil",

                        title: "Civil Demonstration Room",

                        href: "/ComingSoon",

                        icon: Hammer,
                    },

                    {
                        id: "ei",

                        title: "EI Room",

                        href: "/ComingSoon",

                        icon: Zap,
                    },

                    {
                        id: "track",

                        title: "Demonstration Track",

                        href: "/ComingSoon",

                        icon: Route,
                    },
                ],
            },
        ],
    },

    {
        id: "facilities",

        title: "Facilities",

        children: [
            {
                id: "library",

                title: "Library",

                href: "/ComingSoon",

                icon: Book,
            },

            {
                id: "lab",

                title: "Computer Lab",

                href: "/ComingSoon",

                icon: Computer,
            },

            {
                id: "hostel",

                title: "Hostel & Guest House",

                href: "/ComingSoon",

                icon: Bed,
            },

            {
                id: "canteen",

                title: "Canteen",

                href: "/ComingSoon",

                icon: Utensils,
            },

            {
                id: "sports",

                title: "Holistic Development",

                icon: Dumbbell,

                children: [
                    {
                        id: "cricket",
                        title: "Cricket",
                        href: "/ComingSoon",
                        icon: GiCricketBat,
                    },

                    {
                        id: "badminton",
                        title: "Badminton",
                        href: "/ComingSoon",
                        icon: GiShuttlecock,
                    },

                    {
                        id: "basketball",
                        title: "Basketball",
                        href: "/ComingSoon",
                        icon: FaBasketballBall,
                    },

                    {
                        id: "chess",
                        title: "Chess",
                        href: "/ComingSoon",
                        icon: FaChess,
                    },

                    {
                        id: "table-tennis",
                        title: "Table Tennis",
                        href: "/ComingSoon",
                        icon: FaTableTennis,
                    },
                    {
                        id: "yoga-meditation",
                        title: "Yoga & Meditation",
                        href: "/ComingSoon",
                        icon: FaSpa,
                    },
                    {
                        id: "morning-assembly",
                        title: "Morning Assembly",
                        href: "/ComingSoon",
                        icon: Bell,
                    },
                    {
                        id: "gym",
                        title: "Gymnasium",
                        href: "/ComingSoon",
                        icon: Dumbbell,
                    },
                ],
            },
        ],
    },

    {
        id: "resources",

        title: "Resources",

        children: [
            {
                id: "ebooks",

                title: "E-Books",

                href: "/EbookHero",

                icon: BookOpen,
            },

            {
                id: "journal",

                title: "Journals",

                href: "ComingSoon",

                icon: Newspaper,
            },

            {
                id: "newsletter",

                title: "Newsletter",

                href: "/ComingSoon",

                icon: ScrollText,
            },

            {
                id: "presentation",

                title: "Presentations",

                href: "/ComingSoon",

                icon: Presentation,
            },

            {
                id: "technical",

                title: "Technical Matters",

                href: "/ComingSoon",

                icon: Settings,
            },

            {
                id: "policies",
                title: "Policies",
                href: "/ComingSoon",
                icon: Shield,
            },

            {
                id: "codesManuals",
                title: "Codes & Manuals",
                href: "/ComingSoon",
                icon: FaBook,
            },

            {
                id: "technicalFilms",
                title: "Technical Films",
                href: "/ComingSoon",
                icon: FaFilm,
            },
        ],
    },

    {
        id: "contact",

        title: "Contact Us",

        href: "/Contact",

        icon: Phone,
    },
];