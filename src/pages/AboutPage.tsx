
const AboutPage = () => {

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
            <span className="text-lg font-semibold">About Us</span>
          </div>
        </div> */}
      </div>

      {/* Main Content Section */}
      <div className="container-aboutus mx-auto px-4 py-12 max-w-[1200px] mx-auto px-5">
        <div className="grid">
          {/* Content Column */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-8">About Us</h2>

            {/* Hero Image */}
            <div className="w-full rounded-lg overflow-hidden shadow-md mb-8">
              <img
                src="./images/gallery/aboutus.jpg"
                alt="About HHI"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    '/gallery/aboutus.jpg';
                }}
              />
            </div>

            {/* Description Paragraph */}
            <div className="hhi-section">
              <p>
                The Centre for Heavy Haul Rail Research &amp; Development (CHHRR&amp;D) is established as a registered society under the Societies Registration Act, 1860, under the aegis of Dedicated Freight Corridor Corporation of India Limited (DFCCIL), a Government of India enterprise under the Ministry of Railways.
              </p>
            </div>

            {/* Highlighted Section 1 */}
            <div className="bg-white p-8 rounded-lg border-l-4 border-blue-600 shadow-sm">
              <p className="text-gray-600 leading-relaxed">
                CHHRR&D has been created with the vision of advancing excellence in heavy haul
                railway systems and related sectors through research, innovation, training,
                consultancy, and knowledge sharing. As India expands its freight rail
                infrastructure and logistics capabilities, the Centre serves as a catalyst for
                developing future-ready solutions that enhance operational efficiency, safety,
                reliability, and sustainability.
              </p>
            </div>

            {/* Description Paragraph */}
            <div className="hhi-section">
              <p className="text-gray-700 leading-relaxed text-base">
                The Centre brings together experts from industry, academia, government organizations,
                and international institutions to promote collaborative research, technology
                development, and the adoption of global best practices in freight transportation. It
                also acts as a platform for policy support, technical advisory services, and the
                dissemination of knowledge across the railway sector.
              </p>
            </div>

            {/* Highlighted Section 2 */}
            <div className="bg-white p-8 rounded-lg border-l-4 border-blue-600 shadow-sm">
              <p className="text-gray-600 leading-relaxed">
                A key pillar of CHHRR&D is the Heavy Haul Institute (HHI), established on 11 July
                2022, a modern training and capacity-building centre dedicated to developing
                competent and skilled railway professionals. Through specialized training
                programmes, certification courses, workshops, and executive development
                initiatives, HHI supports continuous learning and professional excellence.
              </p>
            </div>

            {/* Final Description Paragraph */}
            <div className="hhi-section">
              <p className="text-gray-700 leading-relaxed text-base">
                By integrating research, training, innovation, and industry collaboration, CHHRR&D is
                committed to establishing itself as a Centre of Excellence and contributing to the
                development of safe, efficient, and globally competitive freight transportation
                systems.
              </p>
            </div>
          </div>


        </div>
      </div>
    </div >
  );
};

export default AboutPage;
