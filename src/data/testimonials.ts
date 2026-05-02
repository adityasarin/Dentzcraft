export interface Testimonial {
  name: string;
  location: string;
  profession: string;
  rating: number;
  treatment: string;
  text: string;
  date: string;
  photo?: string;
  videoId?: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Mrs. Poonam Wadhawan",
    location: "Noida",
    profession: "Defence Wife",
    rating: 5,
    treatment: "General Dental Care",
    text: "The entire Dentcraft team is phenomenal — they are so friendly and compassionate. Dr. Aditi is extremely professional and explains everything in such detail that you never feel uncertain about your treatment. It was a smooth experience from start to finish.",
    date: "2025",
    photo: "https://www.dentcraftdentalclinic.com/uploads/testimonial/lg/Mrs_Poonam_Wadhawan1565115699.jpg",
  },
  {
    name: "Ms. Kaanan Kumar",
    location: "Delhi NCR",
    profession: "Model",
    rating: 5,
    treatment: "Dental Treatment",
    text: "After prolonged dental suffering, I finally found an experienced dentist who is empathetic in Dr. Aditi. She treated me so gently and patiently. The entire staff is polite and caring. I would not go anywhere else now.",
    date: "2025",
    photo: "https://www.dentcraftdentalclinic.com/uploads/testimonial/lg/Kaanan1566722374.JPG",
  },
  {
    name: "Mr. Suneeth Dawar",
    location: "Noida",
    profession: "Model",
    rating: 5,
    treatment: "Full Mouth Treatment",
    text: "Like most people, I have always feared dentists. I have had dental work done before and my experience has never been as pain-free, satisfying and comfortable as it has been at Dentcraft. They are extremely professional and their technology is commendable. Completed extensive work in only 2 sittings!",
    date: "2025",
    photo: "https://www.dentcraftdentalclinic.com/uploads/testimonial/lg/Mr_Suneeth_Dawar1565115733.jpg",
  },
  {
    name: "Ms. Parina Arora",
    location: "Noida",
    profession: "Lawyer",
    rating: 5,
    treatment: "Digital Smile Designing",
    text: "I have had crooked teeth since childhood and always felt self-conscious about it. A friend recommended Dentcraft to me and I cannot stop thanking him for it. I cannot explain what a difference it has made to my life. Dr. Aditi's smile designing has completely transformed how I feel about myself.",
    date: "2025",
    photo: "https://www.dentcraftdentalclinic.com/uploads/testimonial/lg/Ms_Parina_Arora15651157661565506431.jpg",
  },
  {
    name: "Ms. Garima",
    location: "Delhi NCR",
    profession: "Anchor",
    rating: 5,
    treatment: "Painless Root Canal Treatment",
    text: "Root Canal Treatments at Dentcraft are quick, efficient and painless. I was dreading it completely but Dr. Aditi and her team made it the most comfortable dental experience I've ever had. Would highly recommend to anyone who is anxious about dental procedures.",
    date: "2025",
  },
];

export const stats = [
  { value: "5000+", label: "Happy Patients" },
  { value: "10+", label: "Years of Excellence" },
  { value: "13+", label: "Specialties" },
  { value: "4.9★", label: "Google Rating" },
];
