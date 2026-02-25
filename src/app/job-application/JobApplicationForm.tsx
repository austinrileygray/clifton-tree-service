"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  message: string;
}

export function JobApplicationForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    // In production, this would send to an API endpoint
    console.log("Application submitted:", data);
    setTimeout(() => {
      router.push("/thank-you");
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
        <div>
          <label className="block text-sm font-semibold mb-1">First Name *</label>
          <input
            {...register("firstName", { required: "Required" })}
            className="w-full border border-borders rounded-small px-4 py-3 text-dark bg-white"
            placeholder="First name"
          />
          {errors.firstName && (
            <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Last Name *</label>
          <input
            {...register("lastName", { required: "Required" })}
            className="w-full border border-borders rounded-small px-4 py-3 text-dark bg-white"
            placeholder="Last name"
          />
          {errors.lastName && (
            <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">Email *</label>
        <input
          type="email"
          {...register("email", { required: "Required" })}
          className="w-full border border-borders rounded-small px-4 py-3 text-dark bg-white"
          placeholder="your@email.com"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">Phone *</label>
        <input
          type="tel"
          {...register("phone", { required: "Required" })}
          className="w-full border border-borders rounded-small px-4 py-3 text-dark bg-white"
          placeholder="(509) 000-0000"
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">Position *</label>
        <select
          {...register("position", { required: "Required" })}
          className="w-full border border-borders rounded-small px-4 py-3 text-dark bg-white"
        >
          <option value="">Select a position</option>
          <option value="grounds-crew">Arborist Grounds Crew</option>
          <option value="climber">Arborist Climber</option>
        </select>
        {errors.position && (
          <p className="text-red-500 text-sm mt-1">{errors.position.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">
          Relevant Experience
        </label>
        <textarea
          {...register("experience")}
          className="w-full border border-borders rounded-small px-4 py-3 text-dark bg-white min-h-[100px]"
          placeholder="Tell us about your relevant experience..."
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">
          Why do you want to work with us?
        </label>
        <textarea
          {...register("message")}
          className="w-full border border-borders rounded-small px-4 py-3 text-dark bg-white min-h-[100px]"
          placeholder="Tell us about yourself..."
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-secondary text-dark rounded-[5px] font-semibold py-4 px-6 text-[1.125em] hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer"
      >
        {submitting ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}
