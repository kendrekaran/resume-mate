import React from "react";
import { useRouter } from "next/navigation";
import { pdf } from "@react-pdf/renderer";
import { IconDownload, IconArrowLeft, IconFileX } from "@tabler/icons-react";
import { UserDetails } from "../types/users";
import PDFDocument from "./PdfDocument";

interface PDFPreviewProps {
  userDetails: UserDetails;
}

const PDFPreview: React.FC<PDFPreviewProps> = ({ userDetails }) => {
  const router = useRouter();
  const [pdfUrl, setPdfUrl] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const generatePdfUrl = async () => {
      if (!userDetails || !userDetails.name) {
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const blob = await pdf(<PDFDocument userDetails={userDetails} />).toBlob();
        const url = URL.createObjectURL(blob);
        setPdfUrl(url);
      } catch {
        setPdfUrl(null);
      } finally {
        setIsLoading(false);
      }
    };
    generatePdfUrl();

    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
    // eslint-disable-next-line
  }, [userDetails]);

  const handleDownloadPDF = () => {
    if (!pdfUrl) return;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = `${userDetails.name.replace(/\s+/g, "_")}_details.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBack = () => {
    router.push("/");
  };

  if (!isLoading && !pdfUrl) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-md w-full border">
          <IconFileX size={48} className="text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold text-slate-800 mb-2">
            No Data Available
          </h2>
          <p className="text-slate-500 mb-6">
            We couldn&apos;t find any details to generate a PDF. Please go back and fill out the form.
          </p>
          <button
            onClick={handleBack}
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-indigo-700 transition focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <IconArrowLeft size={20} />
            Go to Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <header className="sticky top-0 bg-white/90 backdrop-blur border-b border-slate-200 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-slate-900">Document Preview</h1>
            <div className="flex gap-2">
              <button
                onClick={handleBack}
                className="inline-flex items-center gap-2 bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-100 transition text-sm"
              >
                <IconArrowLeft size={18} />
                <span className="hidden sm:inline">Back</span>
              </button>
              <button
                onClick={handleDownloadPDF}
                disabled={isLoading || !pdfUrl}
                className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition text-sm disabled:bg-indigo-300 disabled:cursor-not-allowed"
              >
                <IconDownload size={18} />
                <span className="hidden sm:inline">Download</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-grow p-4 sm:p-6 lg:p-8">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl h-full">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-150px)] min-h-[500px] bg-slate-50">
              <div className="w-14 h-14 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="text-lg font-semibold text-slate-600 mt-6">Generating your document...</p>
              <p className="text-sm text-slate-500 mt-1">This might take a moment.</p>
            </div>
          ) : (
            <iframe
              src={pdfUrl ?? ""}
              className="w-full h-[calc(100vh-150px)] min-h-[500px] border-0 rounded-b-2xl"
              title="PDF Preview"
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default PDFPreview;
