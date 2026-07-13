import { motion } from "framer-motion";
export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden">

      {/* HERO IMAGE */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-[250px] w-full overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop"
          alt="Hero"
          className="h-full w-full object-cover transition duration-700 hover:scale-105"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* CONTENT */}
        <div className="absolute inset-0 flex items-end p-6 md:p-12">

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl space-y-5"
          >

          </motion.div>

        </div>

        {/* FLOATING GLASS CARD */}
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="absolute top-6 right-6 hidden md:block"
        >
          
        </motion.div>

      </motion.div>

    </section>
  );
}