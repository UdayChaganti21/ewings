import { z } from "zod";

export const leadSchema = z.object({
  student_name: z.string().trim().min(1, "Please enter the student name").max(100),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  neet_score: z.number().int().min(0, "Score must be 0–720").max(720, "Score must be 0–720").nullable(),
  applicant_type: z.enum(["Parent", "Student"], { message: "Please choose Parent or Student" }),
  education: z.enum(["Intermediate", "Graduate", "10th Class or below"], { message: "Please choose your education" }),
  stream: z.enum(["BiPC", "MPC", "MBiPC", "Others"]).nullable(),
  neet_qualified: z.enum(["Yes", "No"], { message: "Please tell us if you qualified NEET" }),
  preferred_countries: z.array(z.string().max(40)).min(1, "Pick at least one country").max(30),
});
export type Lead = z.infer<typeof leadSchema>;
