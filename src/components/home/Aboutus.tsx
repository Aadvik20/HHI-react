import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const newsItems = [
    {
        id: 1,
        title: "Safety Seminar Organised at HHI, Noida",
        image:
            "/gallery/latestnews1.jpg",
        description: `DFCCIL's Safety Department organised a two-day Safety Seminar at the Heavy Haul Institute (HHI), Noida, on 30 June–1 July 2026. The seminar was inaugurated by Sh. Praveen Kumar, MD/DFCCIL, who emphasised the importance of safety, continuous learning, and cross-functional collaboration in ensuring reliable freight operations.

Technical sessions by experts from the Operations & Business Development, Signal & Telecom, Mechanical, Safety, Electrical, and Civil departments focused on best practices and proactive safety measures.

The programme concluded with the distribution of certificates to participants by MD/DFCCIL, recognising their commitment to strengthening safety across DFCCIL.`,
    },
    {
        id: 2,
        title: "MD/DFCCIL Leads Walkathon, Inspires HHI Trainees",
        image:
            "/gallery/latestnews21.jpg",
        description: `New Delhi | Sh. Praveen Kumar, Managing Director, DFCCIL, led a 6 km Walkathon at Lodhi Garden, New Delhi, promoting health, fitness, and employee well-being. Officers, employees, and trainees of the Heavy Haul Institute (HHI) enthusiastically participated in the event.

Following the walk, the MD interacted with HHI trainees and encouraged them to uphold discipline, maintain physical fitness, and pursue continuous learning as essential qualities for professional excellence. He motivated the young officers to contribute towards building a stronger, safer, and future-ready DFCCIL.

The event was attended by Col. Mayank Upadhyay, GGM/Training & Research, HHI; Sh. Sudeep Prasad, AGM/CC; and other DFCCIL officials, reflecting the organisation's commitment to fostering a healthy and positive workplace culture.`,
    },
    {
        id: 3,
        title: "HHI Organises ABHAYA 2026 Women's Self-Defence & Personal Safety Workshop",
        image:
            "/gallery/latestnews3.jpg",
        description: `Heavy Haul Institute (HHI), Noida, in association with Noida Police, successfully organised ABHAYA 2026 – Women's Self-Defence & Personal Safety Workshop for women employees of DFCCIL and HHI.

The workshop featured practical self-defence demonstrations and interactive sessions on personal safety, cyber security, situational awareness, emergency response, and everyday safety practices. The initiative empowered participants with essential life skills, strengthened their confidence and preparedness, and reaffirmed DFCCIL's commitment to creating a safe, inclusive, and empowering workplace.`,
    },
    {
        id: 4,
        title: "International Heavy Haul Seminar 2026 Successfully Organized",
        image:
            "/gallery/latestnews41.jpg",
        description:
            "The International Heavy Haul Seminar (IHHS) 2026, jointly organized by CHHRR&D and DFCCIL, was successfully held on 5–6 June 2026 under the theme 'Engineering Reliability at Scale.' The seminar brought together railway experts, researchers, and industry leaders, featuring 20+ technical presentations, an in-house Technical Compendium, and a Technology Exhibition with 20+ leading companies, fostering innovation, collaboration, and knowledge exchange in heavy haul railways.",
    },
];

const infiniteNews = [...newsItems, ...newsItems];

export default function AboutSection() {
    const navigate = useNavigate();
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const toggleReadMore = (id: number) => {
        setExpandedId((prev) => (prev === id ? null : id));
    };
    return (
        <section className="relative overflow-hidden bg-[#f7f8fb] py-20">

            {/* Background Texture */}

            <div className="absolute inset-0">

                {/* Base Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100" />

                {/* Diagonal Pattern */}
                <div
                    className="absolute inset-0 opacity-40"
                    style={{
                        backgroundImage: `linear-gradient(135deg, rgba(13, 27, 42, 0.03) 0%, transparent 50%), repeating-linear-gradient(45deg, transparent, #0000001f 30px, rgb(192 57 43 / 18%) 30px, rgb(192 57 43 / 0%) 31px) `,
                    }}
                />

                {/* Top Glow */}
                <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl" />

                {/* Bottom Glow */}
                <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-slate-200/30 blur-3xl" />

            </div>

            {/* Background Pattern */}

            <div className="container relative mx-auto px-4">

                {/* Heading */}

                <div className="mb-14 text-center">

                    <h2 className="text-4xl font-bold text-slate-900">
                        About Us
                    </h2>

                    <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-amber-500" />

                </div>

                <div className="grid gap-8 lg:grid-cols-[2.8fr_1fr]">

                    {/* LEFT SECTION */}

                    <div className="overflow-hidden rounded-[30px] bg-white shadow-xl">

                        <div className="relative">

                            <img
                                src="/gallery/aboutus.jpg"
                                alt=""
                                className="h-[430px] w-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                            {/* <div className="absolute bottom-8 left-8">

                                <p className="text-sm tracking-[5px] uppercase text-white">
                                    HEAVY HAUL RAIL RESEARCH
                                </p>

                                <h3 className="mt-3 text-4xl font-bold text-white">
                                    CHHRR&D
                                </h3>

                            </div> */}

                        </div>

                        <div className="space-y-6 p-8">

                            <span className="inline-flex rounded-full bg-slate-100 px-5 py-2 text-xs font-semibold uppercase tracking-[3px] text-slate-700">
                                About CHHRR&D
                            </span>

                            <p className="leading-8 text-slate-600">
                                The Centre for Heavy Haul Rail Research & Development
                                (CHHRR&D) has been established under the aegis of
                                Dedicated Freight Corridor Corporation of India Limited
                                (DFCCIL), Ministry of Railways, Government of India.
                                The centre promotes innovation, research, industrial
                                collaboration and capacity building in Heavy Haul Rail
                                technologies through world-class infrastructure and
                                international partnerships.
                            </p>

                            <Button onClick={() => navigate("/about")} className="rounded-full bg-slate-900 px-8 hover:bg-slate-800 py-2">
                                Know More
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>

                        </div>

                    </div>

                    {/* RIGHT SECTION */}

                    <div className="overflow-hidden rounded-[30px] bg-white shadow-xl">

                        <div className="bg-slate-900 px-6 py-5">

                            <h3 className="text-center text-lg font-bold uppercase tracking-[1px] text-white">
                                Latest News
                            </h3>

                        </div>

                        <div className="relative h-[680px] overflow-hidden">

                            <div className="animate-news-scroll hover:[animation-play-state:paused]">

                                {infiniteNews.map((item, index) => (
                                    <div
                                        key={index}
                                        className="border-b border-slate-200 p-5"
                                    >
                                        <div className="overflow-hidden rounded-2xl">

                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="h-44 w-full object-cover transition duration-500 hover:scale-110"
                                            />

                                        </div>

                                        <h4 className="mt-4 text-lg font-semibold text-slate-900">
                                            {item.title}
                                        </h4>

                                        <p
                                            className={`mt-2 text-sm leading-7 text-slate-600 whitespace-pre-line ${expandedId === item.id ? "" : "line-clamp-2"
                                                }`}
                                        >
                                            {item.description}
                                        </p>

                                        <Button
                                            variant="outline"
                                            onClick={() => toggleReadMore(item.id)}
                                            className="mt-5 rounded-full hover:bg-slate-900 hover:text-white"
                                        >
                                            {expandedId === item.id ? "Show Less" : "Read More"}
                                            <ArrowRight
                                                className={`ml-2 h-4 w-4 transition-transform ${expandedId === item.id ? "rotate-90" : ""
                                                    }`}
                                            />
                                        </Button>

                                    </div>
                                ))}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}