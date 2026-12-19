import VehicleForm from "@/components/VehicleForm";

export default function ShtoMjetPage() {
  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Shto Mjet të Ri</h1>
        <p className="text-gray-500 text-sm mt-1">Plotëso të dhënat e mjetit për ta publikuar</p>
      </div>
      <VehicleForm />
    </div>
  );
}
