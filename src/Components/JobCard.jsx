import { motion } from "framer-motion";
import {
  FaAmazon,
  FaGoogle,
  FaDribbble,
  FaFigma,
  FaAirbnb,
  FaApple,
} from "react-icons/fa";

const jobs = [
  {
    company: "Amazon",
    role: "Senior UI/UX Designer",
    type: "Part-Time · Senior Level",
    salary: "$120/hr",
    icon: <FaAmazon />,
  },
  {
    company: "Google",
    role: "Graphic Designer",
    type: "Part-Time · Flexible Schedule",
    salary: "$150-220k",
    icon: <FaGoogle />,
  },
  {
    company: "Dribbble",
    role: "Senior Motion Designer",
    type: "Contract · Remote",
    salary: "$85/hr",
    icon: <FaDribbble />,
  },
  {
    company: "Figma",
    role: "UX Designer",
    type: "Full-Time · In Office",
    salary: "$200-250k",
    icon: <FaFigma />,
  },
  {
    company: "Airbnb",
    role: "Junior UI/UX Designer",
    type: "Contract · Remote",
    salary: "$100/hr",
    icon: <FaAirbnb />,
  },
  {
    company: "Apple",
    role: "Graphic Designer",
    type: "Full-Time · Flexible",
    salary: "$85-120k",
    icon: <FaApple />,
  },
];

function JobCards() {
  return (
    <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center p-10">
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
        {jobs.map((job, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="relative group"
          >
            {/* Neon Glow */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

            {/* Card */}
            <div className="relative bg-white rounded-2xl shadow-lg p-6 w-72">
              <div className="flex justify-between items-center mb-4">
                <div className="text-2xl text-gray-700">
                  {job.icon}
                </div>
                <button className="text-xs text-gray-400 hover:text-black transition">
                  Save
                </button>
              </div>

              <h3 className="font-semibold text-lg">{job.role}</h3>
              <p className="text-gray-500 text-sm mt-1">
                {job.company}
              </p>

              <p className="text-gray-400 text-xs mt-2">
                {job.type}
              </p>

              <div className="flex justify-between items-center mt-6">
                <span className="font-semibold">
                  {job.salary}
                </span>
                <button className="relative overflow-hidden bg-black text-white text-xs px-4 py-2 rounded-lg transition-all duration-300 
hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 
hover:shadow-lg hover:shadow-pink-500/40 
hover:-translate-y-1 active:scale-95">
  Apply Now
</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default JobCards;