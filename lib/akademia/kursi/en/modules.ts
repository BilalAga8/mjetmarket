/** Përshkrimet dhe lidhjet 3D të moduleve në anglisht. */
export const MODULES_EN: Record<string, { d: string; models: string[] }> = {
  bazat: { d: "Safety, lifting the car, tools and measuring. Without these you do not touch a car.", models: ["The whole car in 3D"] },
  motori: { d: "Petrol and diesel: compression, timing, oil, cooling and the head gasket.", models: ["The engine in 3D", "Oil and cooling in 3D"] },
  karburanti: { d: "Petrol injection, common rail, turbo, EGR, DPF and AdBlue.", models: ["Fuel and turbo in 3D"] },
  elektriku: { d: "Ohm's law, battery, starter, alternator, fuses, sensors and the CAN network.", models: ["Battery and ignition in 3D"] },
  transmisioni: { d: "Clutch, manual and automatic gearboxes, drive shafts and joints.", models: ["Gearbox and clutch in 3D"] },
  shasia: { d: "The parts lives depend on: brakes, bleeding, shock absorbers, ball joints, bearings and tyres.", models: ["Brakes in 3D", "Suspension and tyres in 3D"] },
  hibride: { d: "Theory and safety. High-voltage work is allowed only with certified training.", models: [] },
  karroceria: { d: "Cabin cooling, rust, signs of a crash or flood, airbags.", models: [] },
  mirembajtja: { d: "What is replaced, when and why. How to take in a car and talk to the customer.", models: [] },
  diagnostikimi: { d: "From symptom to cause: method, OBD codes, live data, starting, noises and vibrations.", models: ["Dashboard and diagnostics in 3D"] },
  blerja: { d: "Brings everything together: inspect a used car and write a report.", models: ["The checklist and three cars"] },
};
