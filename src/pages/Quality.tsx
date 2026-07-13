import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Eye, Target } from "lucide-react";

export default function VisionMissionQuality() {
    return (
        <div className="w-full bg-slate-100">

            <div className="relative h-60 md:h-60 overflow-hidden">
                <img
                    src="/gallery/inner_banner.png"
                    alt="Heavy Haul Railway"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-900/20 bg-opacity-10" />
                {/* <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="bg-[#0b1f3a7a] text-white px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg">
                        <TrainFront size={24} />
                        <span className="text-lg font-semibold">Quality Vision & Mission</span>
                    </div>
                </div> */}
            </div>


            <div className="bg-white">
                <div className="max-w-7xl mx-auto space-y-6 py-15 bg-white" style={{background: "#f8f9fa",padding: "30px 30px"}}>
                    <div className="container-quality">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Quality Policy, Vision & Mission</h2>
                    </div>
                    <Card className="overflow-hidden border-0 shadow-lg rounded-2xl p-0">
                        <div className="grid md:grid-cols-1">
                            {/* Image side */}
                            {/* <div className="relative h-64 md:h-auto overflow-hidden group">
                                <img
                                    src="/gallery/vis2.jfif"
                                    alt="Heavy Haul Rail Institute"
                                    className="w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-110"
                                />

                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                                    <div className="flex items-center gap-2 text-white">
                                        <TrainFront className="w-5 h-5 text-red-500" />
                                        <div>
                                            <p className="font-semibold text-sm">Heavy Haul Institute</p>
                                            <p className="text-xs text-slate-300">Noida, Uttar Pradesh</p>
                                        </div>
                                    </div>
                                </div>
                            </div> */}

                            {/* Content side */}
                            <CardContent className="bg-indigo-50 text-[#0b1f3a] p-8 flex flex-col justify-center">
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mb-4">
                                        <ShieldCheck className="w-5 h-5 text-[#0b1f3a]" />
                                    </div>

                                    <h2 className="text-2xl font-bold mb-3">
                                        <span className="text-red-500">Quality</span> Policy
                                    </h2>
                                </div>

                                <p className="text-[#0b1f3a] text-sm leading-relaxed mb-4">
                                    The <span className="text-red-500 font-medium">Centre for Heavy Haul Rail Research &amp; Development (CHHRR&amp;D)</span>{" "}
                                    is committed to providing quality training, research, and innovation through
                                    <span className="text-[#0b1f3a] font-medium"> best faculty, modern technology, industry collaboration</span> and continuous improvement of processes at Heavy Haul Institute Noida.
                                </p>
                                <p>We strive to enhance professional competencies, promote a culture of safety and innovation, and support organizational and national development through excellence in capacity building and knowledge creation.</p>
                            </CardContent>
                        </div>
                    </Card>

                    {/* ---------- GRID: VISION + MISSION ---------- */}
                    <div className="grid md:grid-cols-1 gap-6">

                        <Card className="group overflow-hidden border-0 shadow-lg rounded-2xl p-0 !gap-0">
                            {/* Image */}
                            {/* <div className="overflow-hidden">
                                <img
                                    src="/gallery/vis1.jfif"
                                    alt="Freight train on tracks"
                                    className="block w-full h-48 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                                />
                            </div> */}

                            {/* Content */}
                            <CardContent className="bg-blue-50 text-[#0b1f3a] p-6 mt-0">
                                <div className="flex items-center gap-2 mb-3">
                                    <Eye className="w-4 h-4 text-red-500" />
                                    <h3 className="text-lg font-bold">Vision Statement</h3>
                                </div>

                                <p className="text-sm text-[#0b1f3a] leading-relaxed">
                                    To be a{" "}
                                    <span className="text-red-500 font-medium">
                                        globally recognized Centre of Excellence
                                    </span>{" "}
                                    in Heavy Haul Rail Research, Development, Training, and Innovation,
                                    driving transformative growth in freight transportation, logistics,
                                    and railway systems.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Mission */}
                        <Card className="group overflow-hidden border-0 shadow-lg rounded-2xl p-0">
                            {/* Image */}
                            {/* <div className="overflow-hidden">
                                <img
                                    src="/gallery/gallery3.jpg"
                                    alt="Loaded cargo wagons"
                                    className="block w-full h-48 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                                />
                            </div> */}

                            {/* Content */}
                            <CardContent className="bg-amber-50 text-[#0b1f3a] p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <Target className="w-4 h-4 text-red-500" />
                                    <h3 className="text-lg font-bold">Mission Statement</h3>
                                </div>

                                <p className="text-sm text-[#0b1f3a] leading-relaxed">
                                    To advance excellence in heavy haul railway systems through{" "}
                                    <span className="text-red-500 font-medium">
                                        world-class training, research, and innovation
                                    </span>
                                    , enabling safe, efficient, sustainable, and future-ready transportation
                                    solutions.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
