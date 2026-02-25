"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";

interface WoodChipsFormData {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  phone: string;
  hearAboutUs: string;
  chipLocation: string;
  termsAccepted: boolean;
}

export function WoodChipsForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WoodChipsFormData>();

  const onSubmit = async (data: WoodChipsFormData) => {
    // In production, this would submit to an API endpoint
    console.log("Wood chips form submission:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-medium p-12 text-center">
        <h3 className="mb-4">Thank you!</h3>
        <p className="text-dark/70">
          We received your request for wood chips. We will be in touch when we
          have a load available for your area.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-medium p-8 max-md:p-6"
    >
      <h3 className="mb-6">Request Free Wood Chips</h3>

      <div className="grid grid-cols-2 max-md:grid-cols-1 gap-4 mb-4">
        {/* First Name */}
        <div>
          <label
            htmlFor="firstName"
            className="block text-sm font-semibold mb-1"
          >
            First Name *
          </label>
          <input
            id="firstName"
            type="text"
            className={`w-full border rounded-small px-4 py-3 text-dark outline-none focus:border-primary-light transition-colors ${
              errors.firstName ? "border-red-500" : "border-borders"
            }`}
            {...register("firstName", { required: "First name is required" })}
          />
          {errors.firstName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.firstName.message}
            </p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label
            htmlFor="lastName"
            className="block text-sm font-semibold mb-1"
          >
            Last Name *
          </label>
          <input
            id="lastName"
            type="text"
            className={`w-full border rounded-small px-4 py-3 text-dark outline-none focus:border-primary-light transition-colors ${
              errors.lastName ? "border-red-500" : "border-borders"
            }`}
            {...register("lastName", { required: "Last name is required" })}
          />
          {errors.lastName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>

      {/* Email */}
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-semibold mb-1">
          Email *
        </label>
        <input
          id="email"
          type="email"
          className={`w-full border rounded-small px-4 py-3 text-dark outline-none focus:border-primary-light transition-colors ${
            errors.email ? "border-red-500" : "border-borders"
          }`}
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address",
            },
          })}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Address */}
      <div className="mb-4">
        <label htmlFor="address" className="block text-sm font-semibold mb-1">
          Address *
        </label>
        <input
          id="address"
          type="text"
          className={`w-full border rounded-small px-4 py-3 text-dark outline-none focus:border-primary-light transition-colors ${
            errors.address ? "border-red-500" : "border-borders"
          }`}
          {...register("address", { required: "Address is required" })}
        />
        {errors.address && (
          <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
        )}
      </div>

      {/* Phone */}
      <div className="mb-4">
        <label htmlFor="phone" className="block text-sm font-semibold mb-1">
          Phone *
        </label>
        <input
          id="phone"
          type="tel"
          className={`w-full border rounded-small px-4 py-3 text-dark outline-none focus:border-primary-light transition-colors ${
            errors.phone ? "border-red-500" : "border-borders"
          }`}
          {...register("phone", { required: "Phone number is required" })}
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
        )}
      </div>

      {/* How did you hear about us? */}
      <div className="mb-4">
        <label
          htmlFor="hearAboutUs"
          className="block text-sm font-semibold mb-1"
        >
          How did you hear about us? *
        </label>
        <select
          id="hearAboutUs"
          className={`w-full border rounded-small px-4 py-3 text-dark outline-none focus:border-primary-light transition-colors bg-white ${
            errors.hearAboutUs ? "border-red-500" : "border-borders"
          }`}
          {...register("hearAboutUs", {
            required: "Please select an option",
          })}
        >
          <option value="">Select an option</option>
          <option value="google">Google Search</option>
          <option value="yelp">Yelp</option>
          <option value="facebook">Facebook</option>
          <option value="instagram">Instagram</option>
          <option value="neighbor">Neighbor / Friend</option>
          <option value="saw-truck">Saw Our Truck</option>
          <option value="repeat">Repeat Customer</option>
          <option value="other">Other</option>
        </select>
        {errors.hearAboutUs && (
          <p className="text-red-500 text-sm mt-1">
            {errors.hearAboutUs.message}
          </p>
        )}
      </div>

      {/* Where would you like chips? */}
      <div className="mb-4">
        <label
          htmlFor="chipLocation"
          className="block text-sm font-semibold mb-1"
        >
          Where would you like the chips dumped? *
        </label>
        <textarea
          id="chipLocation"
          rows={4}
          className={`w-full border rounded-small px-4 py-3 text-dark outline-none focus:border-primary-light transition-colors resize-vertical ${
            errors.chipLocation ? "border-red-500" : "border-borders"
          }`}
          placeholder="Describe the location on your property where you'd like the chips dumped (e.g., driveway, side yard, garden bed)."
          {...register("chipLocation", {
            required: "Please describe where you want the chips",
          })}
        />
        {errors.chipLocation && (
          <p className="text-red-500 text-sm mt-1">
            {errors.chipLocation.message}
          </p>
        )}
      </div>

      {/* Terms & Conditions */}
      <div className="mb-6">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 w-5 h-5 accent-primary flex-shrink-0"
            {...register("termsAccepted", {
              required: "You must accept the terms and conditions",
            })}
          />
          <span className="text-sm text-dark/70">
            I understand that wood chip delivery is free and subject to
            availability. Chips will be dumped in a single load and Clifton Tree
            Service is not responsible for spreading or removal. I accept the{" "}
            <a href="/terms-conditions" className="text-primary-light underline">
              terms and conditions
            </a>
            . *
          </span>
        </label>
        {errors.termsAccepted && (
          <p className="text-red-500 text-sm mt-1">
            {errors.termsAccepted.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-block bg-secondary text-dark rounded-[5px] font-semibold leading-[1.25] py-4 px-6 text-[1.125em] transition-all duration-100 ease-in-out hover:opacity-90 active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Submitting..." : "Submit Request"}
      </button>
    </form>
  );
}
