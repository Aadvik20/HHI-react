
export default function Ncvet() {
    return (
        <div className="min-h-screen bg-white">
             {/* Hero Section */}
                <div className="relative h-60 md:h-60 overflow-hidden">
                    <img
                        src="/gallery/inner_banner.png"
                        alt="Heavy Haul Railway"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-blue-900/20 bg-opacity-10" />
                    {/* <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg">
                            <Train size={24} />
                            <span className="text-lg font-semibold">NCVET</span>
                        </div>
                    </div> */}
                </div>
            <div className="py-12 bg-gradient-to-b from-slate-50 to-white">
                {/* Header Section */}
                <div className="w-full bg-gradient-to-b from-slate-50 to-white">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-1 sm:py-1">
                        {/* Heading */}
                        <h1 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4">
                            NCVET Accreditation Recognition
                        </h1>

                        {/* Blue Underline */}
                        <div className="h-1 bg-blue-900 mb-6"></div>

                        {/* Image Section */}
                        <div className="mb-2 sm:mb-4">
                            <div className="rounded-lg overflow-hidden bg-slate-100">
                                <img
                                    src="/gallery/ncvet.jpg"
                                    alt="NCVET Accreditation Event"
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        </div>

                        
                    </div>
                </div>

                {/* Main Content Section */}
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 sm:py-1">

                    {/* First Paragraph */}
                    <div className="highlight">
                        <p className="text-slate-700 leading-relaxed mb-6 text-justify">
                            Dedicated Freight Corridor Corporation of India Limited (DFCCIL) has received recognition from the National Council for Vocational Education and Training (NCVET) for conducting vocational education and training programmes. The NCVET accreditation will be implemented through the Heavy Haul Institute (HHI), Noida, functioning under the Centre for Heavy Haul Rail Research and Development (CHHRR&D), which serves as DFCCIL's dedicated training, research, and capacity-building institution.
                        </p>
                    </div>

                    {/* Highlight Box - About NCVET */}
                    <div className="bg-blue-50 border-l-4 border-blue-900 p-6 mb-8 rounded-r-lg">
                        <p className="text-slate-800">
                            <strong className="text-blue-900">About NCVET: </strong>
                            <span className="text-slate-700">
                                The National Council for Vocational Education and Training (NCVET) is the apex regulatory body established by the Government of India to regulate and strengthen the vocational education, training, and skilling ecosystem in the country. NCVET is responsible for setting standards, promoting quality assurance, and ensuring alignment of vocational education and training with national frameworks such as the National Skill Qualification Framework (NSQF) and the National Credit Framework (NCrF).
                            </span>
                        </p>
                    </div>

                    {/* Second Paragraph */}
                    <p className="text-slate-700 leading-relaxed mb-6 text-justify">
                        The recognition granted by NCVET signifies that DFCCIL has established the necessary systems, infrastructure, governance mechanisms, and training processes required for delivering quality vocational training programmes. The implementation of the accreditation through HHI further reinforces DFCCIL's commitment to developing a skilled, competent, and future-ready workforce for the railway, logistics, and transportation sectors.
                    </p>

                    {/* Third Paragraph */}
                    <p className="text-slate-700 leading-relaxed mb-6 text-justify">
                        The Heavy Haul Institute (HHI), Noida, under CHHRR&D, is DFCCIL's premier training and research institution dedicated to capacity building, professional development, research, and knowledge sharing in the fields of heavy haul railway operations, maintenance, safety, technology, logistics, and management. Equipped with modern training infrastructure, advanced learning facilities, simulation-based training systems, and experienced faculty, HHI conducts specialized programmes for DFCCIL employees and other stakeholders from the railway and related sectors.
                    </p>

                    {/* Fourth Paragraph */}
                    <p className="text-slate-700 leading-relaxed mb-6 text-justify">
                        Through its structured training framework and emphasis on continuous learning, DFCCIL aims to enhance operational excellence, foster innovation, and build specialized competencies required for managing one of the world's most advanced freight railway networks.
                    </p>

                    {/* Fifth Paragraph */}
                    <p className="text-slate-700 leading-relaxed text-justify">
                        The NCVET recognition marks a significant milestone in DFCCIL's efforts to institutionalize skill development and competency-based training. With implementation through HHI, DFCCIL is further strengthening its vision of establishing CHHRR&D and HHI as Centres of Excellence in heavy haul railway training, research, innovation, and skill development, contributing to the national objective of creating a highly skilled workforce for the transportation and logistics sector.
                    </p>
                </div>
            </div>
        </div>
    );
}
