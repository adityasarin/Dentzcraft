export interface TeamMember {
  name: string;
  role: string;
  qualifications: string;
  experience: string;
  specialization: string;
  bio: string;
  image: string;
  awards?: string[];
}

export const team: TeamMember[] = [
  {
    name: "Dr. Aditi Sarin",
    role: "Director & Head Clinician",
    qualifications: "BDS, MDS — RGUHS Gold Medalist",
    experience: "12+ years",
    specialization: "Digital Smile Designing, Implants, Full Mouth Rehabilitation",
    bio: "Dr. Aditi Sarin founded Dentcraft with a vision to deliver the best dental treatments in the world while creating a luxury experience like no other. A university gold medallist from RGUHS and recipient of the BITEIN National Award 2017, she was personally honoured by the Vice President of India Mr. Venkaiah Naidu for her outstanding academic and professional achievements. Patients across NCR seek her out for her gentle, empathetic approach and meticulous attention to detail.",
    image: "https://www.dentcraftdentalclinic.com/assets/images/DC-about.JPG",
    awards: [
      "BITEIN National Award 2017",
      "RGUHS University Gold Medallist",
      "Honoured by VP of India, Mr. Venkaiah Naidu",
      "ISO 9001:2015 Certified Clinic",
    ],
  },
  {
    name: "Specialist Panel",
    role: "Visiting Specialists",
    qualifications: "MDS Qualified",
    experience: "8–15 years each",
    specialization: "Orthodontics, Endodontics, Periodontics, Pedodontics",
    bio: "Dentcraft hosts a panel of some of the best dental specialists from across the country — covering orthodontics, endodontics, periodontics, and paediatric dentistry. Each visiting specialist is MDS-qualified with deep clinical expertise in their respective fields, ensuring every treatment is delivered at the highest standard.",
    image: "/images/team/specialist-panel.jpg",
  },
];
