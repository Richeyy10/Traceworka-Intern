"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import Image from "next/image";
import logo from "../assets/logowithnobkg.png";

// Validation Schema
const internSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  middleName: z.string().optional(),
  lastName: z.string().min(2, "Last name is required"),
  matricNumber: z.string().min(3, "Matric number is required"),
  contactNumber: z.string().min(3, "Contact number is required"),
  email: z.string().email("Invalid email address"),
  schoolName: z.string().min(2, "School name is required"),
  faculty: z.string().min(2, "Faculty is required"),
  department: z.string().min(2, "Department is required"),
  interest: z.string().min(1, "Select an interest area"),
});

export type InternFormData = z.infer<typeof internSchema>;


export default function InternApplicationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<InternFormData>({ resolver: zodResolver(internSchema) });

  const { toast } = useToast();
  const [showOther, setShowOther] = React.useState(false);

  const onSubmit = async (data: InternFormData) => {
    try {
      const res = await fetch("/api/frontend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        toast({ title: "Submission failed", variant: "destructive" });
      } else {
        toast({ title: "✅ Application submitted successfully!", description: "We have received your application." });
        // Reset form after submit
        Object.keys(data).forEach((key) => setValue(key as keyof InternFormData, "" as any));
      }
    } catch (error) {
      toast({ title: "❌ Submission failed", variant: "destructive" });
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <Image src={logo} alt="Company Logo" width={150} height={150} className="" />
        <div className="flex items-center justify-center w-full bg-gray-50">
          <Card className="w-full max-w-2xl shadow-xl rounded-2xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">Internship Application Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input placeholder="First Name" {...register("firstName")} disabled={isSubmitting} />
                  {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}
                </div>

                <div>
                  <Input placeholder="Middle Name" {...register("middleName")} disabled={isSubmitting} />
                </div>

                <div>
                  <Input placeholder="Last Name" {...register("lastName")} disabled={isSubmitting} />
                  {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName.message}</p>}
                </div>

                <div>
                  <Input placeholder="Matric Number" {...register("matricNumber")} disabled={isSubmitting} />
                  {errors.matricNumber && <p className="text-red-500 text-sm">{errors.matricNumber.message}</p>}
                </div>

                <div className="">
                  <Input placeholder="Email Address" {...register("email")} disabled={isSubmitting} />
                  {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                </div>

                <div>
                  <Input placeholder="Contact Number" {...register("contactNumber")} disabled={isSubmitting} />
                  {errors.contactNumber && <p className="text-red-500 text-sm">{errors.contactNumber.message}</p>}
                </div>

                <div className="md:col-span-2">
                  <Input placeholder="School Name" {...register("schoolName")} disabled={isSubmitting} />
                  {errors.schoolName && <p className="text-red-500 text-sm">{errors.schoolName.message}</p>}
                </div>

                <div>
                  <Input placeholder="Faculty" {...register("faculty")} disabled={isSubmitting} />
                  {errors.faculty && <p className="text-red-500 text-sm">{errors.faculty.message}</p>}
                </div>

                <div>
                  <Input placeholder="Department" {...register("department")} disabled={isSubmitting} />
                  {errors.department && <p className="text-red-500 text-sm">{errors.department.message}</p>}
                </div>

                <div className="md:col-span-2">
                  <Select
                    onValueChange={(v) => {
                      if (v === "Other") {
                        setShowOther(true);
                        setValue("interest", ""); // clear the form value for now
                      } else {
                        setShowOther(false);
                        setValue("interest", v); // set the selected value
                      }
                    }}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="What are you interested in learning?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UI/UX Design">UI/UX Design</SelectItem>
                      <SelectItem value="Graphics Design">Graphics Design</SelectItem>
                      <SelectItem value="Frontend Development">Frontend Development</SelectItem>
                      <SelectItem value="Backend Development">Backend Development</SelectItem>
                      <SelectItem value="Full Stack Development">Full Stack Development</SelectItem>
                      <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
                      <SelectItem value="Cyber Security">Cyber Security</SelectItem>
                      <SelectItem value="Cloud Computing">Cloud Computing</SelectItem>
                      <SelectItem value="Mobile App Development">Mobile App Development</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {showOther && (
                    <div>
                      <Input
                        placeholder="Please specify"
                        {...register("interest")}
                        disabled={isSubmitting}
                      />
                      {errors.interest && <p className="text-red-500 text-sm">{errors.interest.message}</p>}
                    </div>
                  )}
                </div>
                <Button type="submit" disabled={isSubmitting} className="md:col-span-2 w-full mt-4">
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
