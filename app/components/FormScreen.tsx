import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import { pdf } from "@react-pdf/renderer";
import { IconEye, IconDownload } from "@tabler/icons-react";
import { UserDetails } from "../types/users";
import { userDetailsSchema } from "../utils/validation";
import PDFDocument from "./PdfDocument";

interface FormScreenProps {
  initialData?: UserDetails;
  onDataChange: (data: UserDetails) => void;
}

const FormScreen: React.FC<FormScreenProps> = ({
  initialData,
  onDataChange,
}) => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<UserDetails>({
    resolver: yupResolver(userDetailsSchema),
    defaultValues: initialData || {
      name: "",
      email: "",
      phone: "",
      position: "",
      description: "",
    },
  });

  const watchedValues = watch();

  React.useEffect(() => {
    onDataChange(watchedValues);
  }, [watchedValues, onDataChange]);

  const handleViewPDF = (data: UserDetails) => {
    onDataChange(data);
    router.push("/preview");
  };

  const handleDownloadPDF = async (data: UserDetails) => {
    try {
      const blob = await pdf(<PDFDocument userDetails={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${data.name.replace(/\s+/g, "_")}_details.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      alert("Error generating PDF. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-12 lg:py-20 flex items-center">
      <div className="w-full max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-slate-100">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Create Your Profile
            </h1>
            <p className="text-slate-500 mt-2 text-base">
              Fill in your details below to generate a PDF document.
            </p>
          </div>
          <form className="space-y-7">
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Full Name *
                </label>
                <input
                  {...register("name")}
                  id="name"
                  type="text"
                  className={`w-full px-3 py-2 text-base border rounded-lg outline-none bg-slate-50 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 ${
                    errors.name ? "border-red-400 focus:ring-red-400" : "border-slate-300"
                  }`}
                  placeholder="e.g., Jane Doe"
                  autoComplete="off"
                />
                {errors.name && (
                  <div className="text-xs text-red-600 mt-1">
                    {errors.name?.message}
                  </div>
                )}
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Email Address *
                </label>
                <input
                  {...register("email")}
                  id="email"
                  type="email"
                  className={`w-full px-3 py-2 text-base border rounded-lg outline-none bg-slate-50 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 ${
                    errors.email ? "border-red-400 focus:ring-red-400" : "border-slate-300"
                  }`}
                  placeholder="you@example.com"
                  autoComplete="off"
                />
                {errors.email && (
                  <div className="text-xs text-red-600 mt-1">
                    {errors.email?.message}
                  </div>
                )}
              </div>
            </div>
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Phone Number *
              </label>
              <input
                {...register("phone")}
                type="tel"
                id="phone"
                className={`w-full px-3 py-2 text-base border rounded-lg outline-none bg-slate-50 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 ${
                  errors.phone ? "border-red-400 focus:ring-red-400" : "border-slate-300"
                }`}
                placeholder="(123) 456-7890"
                autoComplete="off"
              />
              {errors.phone && (
                <div className="text-xs text-red-600 mt-1">
                  {errors.phone?.message}
                </div>
              )}
            </div>
            <div>
              <label
                htmlFor="position"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Position / Title
              </label>
              <input
                {...register("position")}
                id="position"
                type="text"
                className="w-full px-3 py-2 text-base border border-slate-300 rounded-lg outline-none bg-slate-50 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                placeholder="e.g., Senior Developer"
                autoComplete="off"
              />
            </div>
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                About Yourself
              </label>
              <textarea
                {...register("description")}
                id="description"
                rows={4}
                className="w-full px-3 py-2 text-base border border-slate-300 rounded-lg outline-none bg-slate-50 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
                placeholder="A brief summary of your skills and experience..."
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-3">
              <button
                type="button"
                onClick={handleSubmit(handleDownloadPDF)}
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 text-white font-semibold py-2.5 px-4 rounded-lg shadow hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
              >
                <IconDownload size={20} /> Download PDF
              </button>
              <button
                type="button"
                onClick={handleSubmit(handleViewPDF)}
                className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-2.5 px-4 rounded-lg shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
              >
                <IconEye size={20} /> Preview
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormScreen;
