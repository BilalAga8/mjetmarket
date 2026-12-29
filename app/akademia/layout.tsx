import LangSwitch from "@/components/akademia/ModelLang";

/** Butoni i gjuhës është i njëjti në çdo faqe të Akademisë. */
export default function AkademiaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-2 flex justify-end print:hidden"><LangSwitch light /></div>
      {children}
    </>
  );
}
