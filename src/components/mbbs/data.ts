export const FLAG = (slug: string) => `https://wisera.in/mbbs-abroad/flags/${slug}-mbbs.webp`;

export const heroLeft = [
  ["Qualified in NEET but didn't get MBBS seat?", "Don't worry—we'll show you other options to become a doctor."],
  ["Thinking of taking another drop year for NEET?", "Don't decide yet. We will show you how to become a doctor without wasting another year."],
  ["Worried that your NEET score is too low for MBBS?", "Don't lose hope. There may be more options than you think."],
  ["Don't know if you're eligible for MBBS abroad?", "Share your NEET score and academic details—we'll help you understand the options available to you."],
] as const;
export const heroRight = [
  ["Worried about studying MBBS abroad?", "We'll explain everything—from admissions and fees to safety, accommodation, and returning to practice in India."],
  ["Confused about which country is best for MBBS?", "We compare your options based on budget, university quality, and long-term career goals."],
  ["Can't pay ₹80 lakh to ₹1.5 crore for MBBS in India?", "What if we told you that you could complete MBBS in just ₹30 lakh?"],
  ["Still searching for the best way to become a doctor?", "Get personalized guidance based on your NEET score, budget, and career goals—completely free."],
] as const;

export const helps = [
  ["📉", "Low NEET Score? Options Still Exist", "Of 21 lakh NEET aspirants, only about 1.05 lakh secure MBBS seats in India. If you missed the govt cutoff by under 100 marks, consider one more attempt. Otherwise, NMC Approved foreign universities are a legitimate path forward."],
  ["📋", "Is That Foreign MBBS Valid in India?", "Post the NMC Gazette (Nov 2021), the rules changed significantly. Many countries that were previously valid may no longer meet requirements. We verify NMC compliance before recommending any university."],
  ["💰", "Beware of \"18 Lakh\" Promises", "Many consultancies advertise 14-18 lakh packages that exclude hostel, food, travel, insurance, and misc costs. The realistic budget at a quality university is Rs. 25-35 lakhs total. We'll show you the full picture."],
  ["🏢", "Understanding NMC and NeXT Rules", "New NMC norms require 54-month course, English medium instruction, host country license, 12-month supervised India internship, and clearing the NeXT exam. We explain every requirement in plain language."],
  ["🗺", "Which Country Is Right for You?", "Georgia vs Russia vs Kyrgyzstan? Cost, language, safety, hospital exposure, NeXT pass rates — there's a lot to weigh. Our counselors provide personalised guidance based on your profile and budget."],
  ["🤝", "End-to-End Admission Support", "From university selection till your course completion — we're with you at every step, not just at the admission stage."],
] as const;

export const countries = [
  ["georgia", "Georgia", "6-year MD · English medium · Budget-friendly"],
  ["russia", "Russia", "6-year MBBS · Akkreditation exam · Large Indian community"],
  ["kyrgyzstan", "Kyrgyzstan", "Low fees · NeXT-friendly curriculum"],
  ["kazakhstan", "Kazakhstan", "6-7 year programs · Strong infrastructure"],
  ["philippines", "Philippines", "NMAT required · English medium · US-style curriculum"],
  ["bangladesh", "Bangladesh", "Same syllabus as India · Close proximity"],
  ["nepal", "Nepal", "SAARC benefits · NMC-familiar norms"],
  ["belarus", "Belarus", "Established universities · European proximity"],
  ["germany", "Germany", "7.5-year program · German language required"],
  ["uk", "United Kingdom", "UCAT required · High cost · Prestigious degrees"],
  ["usa", "USA", "MCAT required · Pre-med pathway · Highest cost"],
  ["vietnam", "Vietnam", "Safe and student-friendly environment · Strong clinical exposure"],
  ["armenia", "Armenia", "English-medium · Strong clinical training exposure"],
  ["uzbekistan", "Uzbekistan", "Affordable MBBS fee structure · English-medium"],
  ["central-america", "Central America", "US-style medical curriculum · Gateway to global medical careers"],
  ["china", "China", "Advanced hospital-based learning · Modern campuses and laboratories"],
  ["ukraine", "Ukraine", "Ongoing geopolitical concerns · Degree recognition doubts among applicants"],
  ["new-zealand", "New Zealand", "High entry requirements for admission · Excellent post-study career pathways"],
  ["canada", "Canada", "High competition for medical seats · Strong research-focused learning"],
  ["malaysia", "Malaysia", "Degree recognition concerns · English-medium programs available"],
  ["singapore", "Singapore", "Strong global career prospects · Higher tuition than many nations"],
  ["italy", "Italy", "IMAT exam preparation needed · EU degree with global recognition"],
  ["spain", "Spain", "Higher tuition than many MBBS destinations · English-taught programs are limited"],
  ["bosnia", "Bosnia", "Smaller Indian student community · European exposure at affordable cost"],
] as const;

export const nmcRules = [
  ["54-Month Course Duration", "The MBBS/MD program must be a minimum of 54 months of academic study at the foreign institution."],
  ["12-Month Internship Abroad", "Must complete a 12-month internship at the same foreign medical institution before graduation."],
  ["English Medium Instruction", "The entire course must be taught and examined in the English language throughout all years."],
  ["Host Country License", "Must obtain a license to practice medicine in the country where the degree is awarded, on par with local citizens."],
  ["12-Month India Internship", "After returning, must complete a supervised 12-month internship at an NMC Approved Indian hospital."],
  ["Clear the NeXT Exam", "Must pass the National Exit Test (NeXT), which replaced the FMGE, to receive an Indian medical license."],
] as const;

export const comparison = [
  ["Georgia", "Rs. 25-32 Lakhs", "6 Years", "Yes", "Qualifying only", "Yes"],
  ["Russia", "Rs. 28-38 Lakhs", "6 Years", "Partial", "Qualifying only", "Yes"],
  ["Kyrgyzstan", "Rs. 20-28 Lakhs", "5-6 Years", "Yes", "Qualifying only", "Yes"],
  ["Kazakhstan", "Rs. 25-35 Lakhs", "6-7 Years", "Partial", "Qualifying only", "Yes"],
  ["Philippines", "Rs. 35-45 Lakhs", "5.5 Years", "Yes", "NMAT required", "Conditional"],
  ["Bangladesh", "Rs. 30-40 Lakhs", "5 Years", "Yes", "Qualifying only", "Conditional"],
  ["Germany", "Rs. 15-20 Lakhs*", "7.5 Years", "German required", "Not required", "Conditional"],
] as const;

export const whyUs = [
  ["No Hidden Costs, Ever", "We break down the complete cost of MBBS abroad — tuition, hostel, food, insurance, travel etc — before you commit. No \"18 lakh\" traps here."],
  ["NMC-Compliant Partners Only", "Every university we recommend has been verified against NMC's gazette, WDOMS listing, and host country licensing provisions. We reject non-compliant universities."],
  ["Honest Admission Advice", "If repeating NEET is a better choice for your profile, we'll tell you that. We're not here to fill seats — we're here to help build doctors."],
  ["Hyderabad-Based, Accessible", "Visit us in person near Miyapur Metro Station, Hyderabad. Meet the counselors face-to-face before making any decision."],
] as const;

export const checklist = [
  "NMC gazette and WDOMS listing confirmed",
  "Host country medical license available to Indian students",
  "City population above 7 lakh for clinical exposure",
  "English medium instruction throughout all years",
  "University age minimum 70 years in medical education",
  "Indian Embassy present in the country",
  "International airport in the city of study",
  "NeXT exam pass rate history analysed",
];

export const faqs = [
  ["NEET long-term vs MBBS abroad — which is better?", "Out of 21 lakh NEET aspirants, only about 1.05 lakh secure MBBS seats in India (government and private combined). If you missed a government seat by fewer than 100 marks, one more NEET attempt is worth considering. If the gap is larger, NMC Approved MBBS abroad is a legitimate, globally recognised path to becoming a doctor."],
  ["What is the minimum NEET score to study MBBS abroad?", "The minimum qualifying NEET score to be eligible for MBBS abroad varies by year and category — generally between 97 and 130 marks. You do not need a high rank; you just need to clear the qualifying threshold. Contact us to confirm the current cutoff for your reservation category."],
  ["Is an MBBS degree from abroad valid in India?", "Yes — provided the university is NMC Approved and all NMC gazette conditions are met. After returning to India, you must complete a 12-month supervised internship and clear the NeXT (National Exit Test). All Wisera partner universities are pre-verified for NMC compliance."],
  ["What is the realistic total budget for MBBS abroad?", "Agencies that advertise 14-18 lakh packages typically exclude hostel, food, travel, books, insurance, and miscellaneous costs. The realistic all-inclusive budget at a quality NMC Approved university is Rs. 25-35 lakhs for the full 6-year program. For budgets below Rs. 20 lakhs, we strongly advise against falling into misleading packages."],
  ["Can I get a bank loan for MBBS abroad?", "Yes. Under RBI regulations, Indian students pursuing education abroad can avail education loans from nationalised banks. The amount depends on parents' income proof (three years of ITR or salary certificate). Visit your nearest nationalised bank branch for terms and conditions. We can assist with the documentation process."],
  ["What are the complete NMC rules for foreign MBBS graduates?", "Per the NMC Gazette (18/11/2021), a foreign medical graduate must: complete a minimum 54-month course in English medium with mandatory Schedule-I subjects; complete a 12-month internship at the same foreign institution; obtain a license to practice medicine in the degree-awarding country; complete a 12-month supervised internship in India; and clear the NeXT exam. Failure to meet any single criterion bars NMC registration."],
  ["How do I choose the best college for MBBS abroad?", "Key factors: NMC gazette compliance confirmed, host country medical license available to Indian students, English medium instruction, city population above 7 lakh for patient exposure, university age minimum 70 years in medicine, WDOMS/WHO listing, Indian Embassy in the country, and international airport in the city. Our counselors shortlist universities that meet all these criteria for your profile and budget."],
] as const;

export const formCountries = ["Georgia","Russia","Central America","Kazakhstan","Kyrgyzstan","Uzbekistan","Vietnam","Philippines","Italy","China","Bangladesh","Belarus","Nepal","Tajikistan"];
