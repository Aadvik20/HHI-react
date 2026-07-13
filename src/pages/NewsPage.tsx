import { useMemo, useState } from "react";

import HeroBanner from "@/components/newsletter/HeroSection";
import ArchiveSidebar from "@/components/newsletter/ArchiveSidebar";
import NewsGrid from "@/components/newsletter/Newsletter";
import LatestWire from "@/components/newsletter/LatestWire";
import Pagination from "@/components/newsletter/Pagination";

// Dummy Data
const newsData = [
    {
        id: 1,
        year: 2026,
        title: "Future of Sustainable Architecture",
        description:
            "Exploring how modern cities are adapting eco-friendly design systems.",
        image:
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop",
        category: "Design",
        readTime: "6 min",
    },
    {
        id: 2,
        year: 2026,
        title: "AI is Redefining Creativity",
        description:
            "Artificial Intelligence is now becoming a core part of creative workflows.",
        image:
            "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2000&auto=format&fit=crop",
        category: "AI",
        readTime: "8 min",
    },
    {
        id: 3,
        year: 2025,
        title: "Quantum Computing Breakthrough",
        description:
            "Researchers achieved new milestone in quantum processing power.",
        image:
            "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop",
        category: "Tech",
        readTime: "7 min",
    },
    {
        id: 4,
        year: 2024,
        title: "Digital India Innovation",
        description:
            "Digital transformation is helping businesses scale faster.",
        image:
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2000&auto=format&fit=crop",
        category: "Technology",
        readTime: "5 min",
    },
    {
        id: 5,
        year: 2023,
        title: "Smart City Development",
        description: "Innovative infrastructure projects are reshaping urban living.",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop",
        category: "Innovation",
        readTime: "6 min",
    },
    {
        id: 6,
        year: 2022,
        title: "Renewable Energy Revolution",
        description: "Clean energy initiatives continue to grow across the world.",
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2000&auto=format&fit=crop",
        category: "Energy",
        readTime: "5 min",
    },
];

const wireData = [
    {
        id: 1,
        title: "Markets show strong recovery after tech surge",
        time: "2 min ago",
        category: "Finance",
    },
    {
        id: 2,
        title: "New AI model surpasses human benchmarks",
        time: "10 min ago",
        category: "AI",
    },
    {
        id: 3,
        title: "Global climate summit updates announced",
        time: "25 min ago",
        category: "World",
    },
    {
        id: 4,
        title: "SpaceX prepares next Mars mission test",
        time: "1 hr ago",
        category: "Space",
    },
    
];

export default function NewsPortal() {



    const [page, setPage] = useState(1);
    const [selectedYear, setSelectedYear] = useState(2026);

    const handleYearChange = (year: number) => {
        console.log("Received Year:", year);
        setSelectedYear(year);
        setPage(1);
        console.log("Selected Year:", selectedYear);
        console.log(newsData);
        console.log(filteredNews);
        console.log("NewsGrid Data:", filteredNews);
    };

    const filteredNews = useMemo(() => {
        return newsData.filter(
            (item) => item.year === selectedYear
        );
    }, [selectedYear]);
    const ITEMS_PER_PAGE = 2;

    const totalPages = Math.max(
        1,
        Math.ceil(filteredNews.length / ITEMS_PER_PAGE)
    );

    const paginatedNews = filteredNews.slice(
        (page - 1) * ITEMS_PER_PAGE,
        page * ITEMS_PER_PAGE
    );
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
            <HeroBanner />

            <div className="mx-auto max-w-7xl px-5 lg:px-10 py-10">
                <div className="grid grid-cols-1 xl:grid-cols-[300px_1fr] gap-10">

                    <ArchiveSidebar
                        activeYear={selectedYear}
                        onYearChange={handleYearChange}
                    />

                    <main className="space-y-20">

                        <div className="flex flex-col lg:flex-row gap-10">

                            <div className="flex-1 space-y-10">

                                <NewsGrid
                                    key={`${selectedYear}-${page}`}
                                    data={paginatedNews}
                                />

                                <Pagination
                                    currentPage={page}
                                    totalPages={totalPages}
                                    onPageChange={setPage}
                                />

                            </div>

                            <div className="w-full lg:w-[330px]">
                                <LatestWire data={wireData} />
                            </div>

                        </div>

                    </main>

                </div>
            </div>
        </div>
    );
}