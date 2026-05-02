import { team } from "@/data/team";
import Image from "next/image";
import Link from "next/link";

export default function TeamSection() {
  return (
    <section className="py-20 bg-white" id="team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Our Doctors</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}>
            Meet Your Smile Team
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Four MDS-qualified specialists dedicated to exceptional, personalised dental care.
            We&apos;re not a chain — we&apos;re your neighbourhood experts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {team.map((member) => (
            <div key={member.name} className="group text-center">
              <div className="w-32 h-32 mx-auto mb-5 rounded-full overflow-hidden shadow-md group-hover:scale-105 transition-transform duration-300 border-4 border-teal-100">
                {member.image.startsWith("http") ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-teal-100 to-teal-200 flex items-center justify-center text-4xl">
                    👨‍⚕️
                  </div>
                )}
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-0.5">{member.name}</h3>
              <p className="text-teal-600 text-sm font-semibold mb-1">{member.role}</p>
              <p className="text-gray-400 text-xs mb-2">{member.qualifications}</p>
              <span className="inline-block bg-teal-50 text-teal-700 text-xs font-medium px-3 py-1 rounded-full mb-3">
                {member.experience} experience
              </span>
              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{member.bio}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/about" className="text-teal-600 font-semibold hover:underline">
            Learn more about our team →
          </Link>
        </div>
      </div>
    </section>
  );
}
