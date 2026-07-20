/* =============================================================
   MediCare+ — Shared site data (images, content)
   All images are local assets under /images
   ============================================================= */

export const CLINIC = {
  name: 'MediCare+',
  tagline: 'Premium Multispeciality Clinic',
  phone: '+91 00000 00000',
  phoneRaw: '+910000000000',
  emergency: '108',
  email: 'care@medicareplus.in',
  address: '12 Wellness Avenue, MG Road, Bengaluru 560001',
  hours: 'Mon - Sat: 8:00 AM - 10:00 PM',
  hoursSunday: 'Sun: 9:00 AM - 2:00 PM',
  whatsapp: '910000000000',
  mapQuery: 'MG Road Bengaluru',
};

export const NAV = [
  { label: 'Home', href: './index.html' },
  { label: 'About', href: './about.html' },
  { label: 'Doctors', href: './doctors.html' },
  { label: 'Departments', href: './departments.html' },
  { label: 'Services', href: './services.html' },
  { label: 'Facilities', href: './facilities.html' },
  { label: 'Gallery', href: './gallery.html' },
  { label: 'Blog', href: './blog.html' },
  { label: 'FAQ', href: './faq.html' },
  { label: 'Contact', href: './contact.html' },
];

export const DOCTORS = [
  { id: 'd1', name: 'Dr. Aarav Sharma', spec: 'Cardiologist', dept: 'Cardiology', img: './images/doctor 1.webp', qual: 'MD, DM (Cardiology)', exp: '18 Years', lang: 'English, Hindi, Kannada', slug: 'aarav-sharma' },
  { id: 'd2', name: 'Dr. Priya Menon', spec: 'Neurologist', dept: 'Neurology', img: './images/doctor2.jpeg', qual: 'MD, DM (Neurology)', exp: '15 Years', lang: 'English, Malayalam, Tamil', slug: 'priya-menon' },
  { id: 'd3', name: 'Dr. Rohan Verma', spec: 'Orthopedic Surgeon', dept: 'Orthopedic', img: './images/doctor3.jpeg', qual: 'MS (Ortho)', exp: '20 Years', lang: 'English, Hindi', slug: 'rohan-verma' },
  { id: 'd4', name: 'Dr. Ananya Iyer', spec: 'Gynecologist', dept: 'Gynecology', img: './images/doctor4.avif', qual: 'MD (OBG)', exp: '12 Years', lang: 'English, Tamil, Hindi', slug: 'ananya-iyer' },
  { id: 'd5', name: 'Dr. Vikram Rao', spec: 'Pediatrician', dept: 'Pediatrician', img: './images/doctor5.webp', qual: 'MD (Pediatrics)', exp: '14 Years', lang: 'English, Telugu, Hindi', slug: 'vikram-rao' },
  { id: 'd6', name: 'Dr. Meera Nair', spec: 'Dermatologist', dept: 'Dermatology', img: './images/doctor6.jpg', qual: 'MD (Dermatology)', exp: '10 Years', lang: 'English, Malayalam', slug: 'meera-nair' },
];

export const DEPARTMENTS = [
  { name: 'General Physician', desc: 'Comprehensive primary care for everyday health concerns and chronic conditions.', img: './images/banner 1.jpeg', slug: 'general-physician', icon: 'stethoscope', doctorId: 'd1' },
  { name: 'Cardiology', desc: 'Advanced heart care with ECG, echo, angioplasty and cardiac rehabilitation.', img: './images/banner 2.jpg', slug: 'cardiology', icon: 'heart', doctorId: 'd1' },
  { name: 'Neurology', desc: 'Diagnosis and treatment of disorders of the brain, spine and nervous system.', img: './images/banner 3.webp', slug: 'neurology', icon: 'brain', doctorId: 'd2' },
  { name: 'Orthopedic', desc: 'Bone, joint and muscle care including joint replacement and sports injury.', img: './images/doctor4.avif', slug: 'orthopedic', icon: 'bone', doctorId: 'd3' },
  { name: 'Dentist', desc: 'Complete dental care from routine cleaning to cosmetic and implant dentistry.', img: './images/banner 1.jpeg', slug: 'dentist', icon: 'tooth', doctorId: 'd1' },
  { name: 'ENT', desc: 'Ear, nose and throat specialists for all ages with advanced micro-surgery.', img: './images/banner 2.jpg', slug: 'ent', icon: 'ear', doctorId: 'd2' },
  { name: 'Pediatrician', desc: 'Gentle, expert care for infants, children and adolescents.', img: './images/banner 3.webp', slug: 'pediatrician', icon: 'child', doctorId: 'd5' },
  { name: 'Gynecology', desc: 'Women\'s health, maternity care and minimally invasive gynecology.', img: './images/doctor5.webp', slug: 'gynecology', icon: 'female', doctorId: 'd4' },
  { name: 'Dermatology', desc: 'Skin, hair and nail care with cosmetic and medical dermatology.', img: './images/banner 1.jpeg', slug: 'dermatology', icon: 'skin', doctorId: 'd6' },
  { name: 'Emergency', desc: '24x7 emergency care with rapid response and trauma management.', img: './images/banner 2.jpg', slug: 'emergency', icon: 'ambulance', doctorId: 'd1' },
  { name: 'Diagnostics', desc: 'Full-range lab and imaging diagnostics with same-day reporting.', img: './images/banner 3.webp', slug: 'diagnostics', icon: 'microscope', doctorId: 'd1' },
  { name: 'Physiotherapy', desc: 'Rehabilitation and pain management with modern physiotherapy.', img: './images/doctor6.jpg', slug: 'physiotherapy', icon: 'therapy', doctorId: 'd3' },
];

export const FACILITIES = [
  { name: 'Laboratory', desc: 'NABL-accredited diagnostics', img: './images/doctor3.jpeg', icon: 'flask' },
  { name: 'Operation Theatre', desc: 'Modular, sterile suites', img: './images/doctor4.avif', icon: 'scalpel' },
  { name: 'ICU', desc: '24x7 critical care', img: './images/doctor5.webp', icon: 'pulse' },
  { name: 'Emergency', desc: 'Rapid response unit', img: './images/doctor6.jpg', icon: 'ambulance' },
  { name: 'MRI', desc: '1.5T high-field MRI', img: './images/banner 1.jpeg', icon: 'mri' },
  { name: 'CT Scan', desc: '128-slice CT imaging', img: './images/banner 2.jpg', icon: 'ct' },
  { name: 'Ultrasound', desc: '4D ultrasound', img: './images/banner 3.webp', icon: 'wave' },
  { name: 'Pharmacy', desc: '24x7 in-house', img: './images/doctor2.jpeg', icon: 'pill' },
  { name: 'Ambulance', desc: 'GPS-enabled fleet', img: './images/banner 1.jpeg', icon: 'car' },
  { name: 'Parking', desc: 'Multi-level, secure', img: './images/banner 2.jpg', icon: 'bed' },
  { name: 'Private Rooms', desc: 'AC deluxe suites', img: './images/banner 3.webp', icon: 'bed' },
  { name: 'Waiting Lounge', desc: 'Comfortable seating', img: './images/doctor1.webp', icon: 'sofa' },
];

export const STATS = [
  { value: 85000, suffix: '+', label: 'Happy Patients', icon: 'patients' },
  { value: 60, suffix: '+', label: 'Expert Doctors', icon: 'doctor' },
  { value: 25, suffix: '', label: 'Awards Won', icon: 'award' },
  { value: 8, suffix: '', label: 'Branches', icon: 'branch' },
  { value: 22, suffix: '+', label: 'Years Experience', icon: 'calendar' },
];

export const TESTIMONIALS = [
  { name: 'Rajesh Kumar', role: 'Cardiac Patient', img: './images/doctor 1.webp', rating: 5, text: 'The cardiology team saved my life. Dr. Aarav Sharma and the ICU staff were exceptional. World-class care with a human touch.' },
  { name: 'Sneha Patel', role: 'New Mother', img: './images/doctor2.jpeg', rating: 5, text: 'From prenatal to delivery, Dr. Ananya made my pregnancy journey beautiful. The maternity suites are luxurious and the staff so caring.' },
  { name: 'Mohammed Ali', role: 'Orthopedic Patient', img: './images/doctor3.jpeg', rating: 5, text: 'After my knee replacement surgery I am walking pain-free in 3 weeks. The physiotherapy team is outstanding. Highly recommend!' },
  { name: 'Lakshmi Rao', role: 'Pediatric Parent', img: './images/doctor 1.webp', rating: 5, text: 'Dr. Vikram is so gentle with kids. My toddler actually looks forward to his check-ups now. The clinic is spotless and well-organized.' },
];

export const BLOG_POSTS = [
  { id: 'b1', title: '10 Ways to Keep Your Heart Healthy After 40', cat: 'Cardiology', date: '2024-11-12', author: 'Dr. Aarav Sharma', img: './images/banner 1.jpeg', excerpt: 'Heart disease is the leading cause of death globally, but 80% of premature heart attacks are preventable. Here are 10 science-backed habits.', slug: 'heart-health-after-40' },
  { id: 'b2', title: 'Understanding Migraines: Causes & New Treatments', cat: 'Neurology', date: '2024-10-28', author: 'Dr. Priya Menon', img: './images/banner 2.jpg', excerpt: 'Migraines affect 1 in 7 people worldwide. We break down the latest understanding of triggers and the newest treatment options available.', slug: 'understanding-migraines' },
  { id: 'b3', title: 'A Parent’s Guide to Childhood Vaccination', cat: 'Pediatrics', date: '2024-10-10', author: 'Dr. Vikram Rao', img: './images/banner 3.webp', excerpt: 'Vaccines are one of the most powerful tools to protect your child. A complete timeline of vaccinations from birth to adolescence.', slug: 'childhood-vaccination-guide' },
  { id: 'b4', title: '5 Signs You Should See a Dermatologist', cat: 'Dermatology', date: '2024-09-22', author: 'Dr. Meera Nair', img: './images/banner 1.jpeg', excerpt: 'Your skin reflects your overall health. These five signs are easy to ignore but warrant a professional dermatological consultation.', slug: 'signs-to-see-dermatologist' },
  { id: 'b5', title: 'Post-Surgery Recovery: A Complete Guide', cat: 'Orthopedic', date: '2024-09-05', author: 'Dr. Rohan Verma', img: './images/banner 2.jpg', excerpt: 'Recovery after surgery is as important as the surgery itself. Learn the milestones, dos and don’ts for a smooth, fast recovery.', slug: 'post-surgery-recovery' },
  { id: 'b6', title: 'The Importance of Annual Health Check-ups', cat: 'Preventive Care', date: '2024-08-18', author: 'Dr. Aarav Sharma', img: './images/banner 3.webp', excerpt: 'Prevention is better than cure. An annual full-body check-up can detect silent conditions early, when they are most treatable.', slug: 'annual-health-checkups' },
];

export const BLOG_CATEGORIES = [
  { name: 'Cardiology', count: 8 },
  { name: 'Neurology', count: 6 },
  { name: 'Pediatrics', count: 5 },
  { name: 'Dermatology', count: 4 },
  { name: 'Orthopedic', count: 7 },
  { name: 'Preventive Care', count: 9 },
];

export const GALLERY = [
  { img: './images/banner 1.jpeg', cat: 'clinic', title: 'Reception Area', sub: 'Welcoming lobby' },
  { img: './images/banner 2.jpg', cat: 'equipment', title: 'MRI Suite', sub: '1.5T scanner' },
  { img: './images/banner 3.webp', cat: 'team', title: 'Surgical Team', sub: 'In the OT' },
  { img: './images/doctor3.jpeg', cat: 'clinic', title: 'Patient Room', sub: 'Private suite' },
  { img: './images/doctor4.avif', cat: 'equipment', title: 'ICU', sub: 'Critical care' },
  { img: './images/doctor5.webp', cat: 'team', title: 'Nursing Staff', sub: 'Caring team' },
];

export const FAQS = [
  { q: 'How do I book an appointment at MediCare+?', a: 'You can book an appointment in three ways: click the "Book Appointment" button on any page and fill out the form, call us at +91 98765 43210, or use the WhatsApp floating button. We confirm all online bookings within 30 minutes during working hours.' },
  { q: 'Do you accept health insurance?', a: 'Yes. We are empanelled with all major health insurance providers including Star Health, ICICI Lombard, HDFC Ergo, Bajaj Allianz and New India Assurance. Please carry your insurance card and a valid ID at the time of admission.' },
  { q: 'Is the emergency department open 24x7?', a: 'Absolutely. Our Emergency Department never closes. We have a dedicated trauma team, ambulance network and ICU backup available round-the-clock, every day of the year including all holidays.' },
  { q: 'Can I get my lab reports online?', a: 'Yes. All diagnostic reports are uploaded to your patient portal within 24 hours of testing. You will receive an SMS with a secure link. Hard copies are available at the lab counter on request.' },
  { q: 'Do you provide home sample collection?', a: 'Yes, our trained phlebotomists provide home blood sample collection across the city between 6:30 AM and 9:00 PM. Book through our website or call the lab directly. There is no extra charge for home collection within 10 km.' },
  { q: 'What should I bring to my first appointment?', a: 'Please bring a government-issued photo ID, any previous medical records or prescriptions, recent test reports, and your insurance card if applicable. Arriving 15 minutes early helps us complete registration smoothly.' },
  { q: 'Do you have a pharmacy on-site?', a: 'Yes. Our in-house pharmacy is open 24x7 and stocks a complete range of branded and generic medicines. We also offer doorstep medicine delivery for chronic patients within city limits.' },
  { q: 'Can I choose my doctor?', a: 'Of course. While our front desk can recommend the right specialist for your condition, you are always free to choose or request any specific doctor based on your preference and their availability.' },
];
