export type Faq = { question: string; answer: string };

export type Service = {
  slug: string;
  path: string;
  name: string;
  navName: string;
  primaryKeyword: string;
  title: string;
  description: string;
  heroTitle: string;
  heroText: string;
  imageKey: string;
  intro: string;
  signs: string[];
  work: { title: string; text: string }[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "tires",
    path: "/tires",
    name: "New & used tires",
    navName: "Tires",
    primaryKeyword: "tires Detroit",
    title: "Tires Detroit | New & Used Tire Shop",
    description: "Shop new and used tires in Detroit for cars, SUVs, and work vehicles. Call Sales & Service on Van Dyke for current sizes, options, and installation.",
    heroTitle: "Tires in Detroit, Selected for How You Drive",
    heroText: "New and used options for daily cars, work vans, and trucks, with practical guidance on fit and tread.",
    imageKey: "tires",
    intro: "The right tire depends on your vehicle, load, driving, and budget. We help you compare available new and used options without pushing a one-size-fits-all answer.",
    signs: ["Tread is worn or uneven", "Sidewalls are cracked or bulging", "Vibration continues after balancing", "You need a seasonal or work-vehicle set"],
    work: [
      { title: "New tires", text: "Ask about available sizes and options for commuting, hauling, and mixed Detroit driving." },
      { title: "Used tires", text: "A budget-conscious option after tread, age, casing, and sidewall condition are checked." },
      { title: "Rotation & balancing", text: "Routine rotation and proper balance help manage uneven wear and steering-wheel vibration." },
    ],
    faqs: [
      { question: "Do you sell both new and used tires in Detroit?", answer: "Yes. Available sizes and condition vary, so call with your tire size and vehicle details for current options." },
      { question: "How do I find my tire size?", answer: "Look on the driver-side door placard or the tire sidewall. Bring either the size or your vehicle year, make, and model." },
      { question: "Can one worn tire be replaced?", answer: "Sometimes. Tread depth on the other tires, drivetrain requirements, and overall condition determine whether one tire is a sensible match." },
      { question: "How often should tires be rotated?", answer: "Follow your owner's manual. Many vehicles use a 5,000–8,000 mile interval, but driving and wear patterns can change that timing." },
    ],
  },
  {
    slug: "truck-tires",
    path: "/truck-tires",
    name: "Truck & commercial tires",
    navName: "Truck Tires",
    primaryKeyword: "truck tires near me",
    title: "Truck Tires Detroit | Commercial Tire Service",
    description: "Commercial truck tires and semi-truck tire service in Detroit. Visit Sales & Service on Van Dyke or call for in-shop and 24-hour road-service availability.",
    heroTitle: "Truck Tires in Detroit for Work That Can't Wait",
    heroText: "Commercial tire service for work trucks and semis, with in-shop care and 24-hour road service for semi-truck tire repairs.",
    imageKey: "truck",
    intro: "A work truck earns its keep on the road. We service commercial tire needs from our Detroit shop and offer 24-hour road service specifically for semi-truck tire repairs.",
    signs: ["Tread is nearing the wear bars", "A steer or drive tire loses pressure", "Road impact damaged a sidewall", "A work truck cannot safely reach the shop"],
    work: [
      { title: "Commercial tires", text: "Call with axle position, size, vehicle, and load details so available options can be matched to the job." },
      { title: "Semi road service", text: "Emergency tire road service is listed 24 hours for semi trucks. Call to confirm location, coverage, and response availability." },
      { title: "In-shop inspection", text: "We check visible casing, tread, and wheel concerns before discussing repair or replacement." },
    ],
    faqs: [
      { question: "Do you offer 24-hour truck tire road service?", answer: "The shop lists 24-hour road service for semi-truck tire repairs. Call (313) 365-8560 to confirm coverage and current response availability." },
      { question: "What details should a fleet driver provide?", answer: "Share the truck location, tire size, axle position, visible damage, and whether the vehicle is loaded. Photos can help when safe to take them." },
      { question: "Do you work on commercial vehicles in the shop?", answer: "Yes. Truck tire repair and broader truck repair are among the shop's published services." },
      { question: "Can a commercial tire be repaired?", answer: "That depends on the injury location, casing condition, run-flat history, and inspection findings. Safety determines the answer, not convenience." },
    ],
  },
  {
    slug: "suspension",
    path: "/services/suspension",
    name: "Suspension & struts",
    navName: "Suspension & Struts",
    primaryKeyword: "suspension repair Detroit",
    title: "Suspension Repair Detroit | Shocks & Struts",
    description: "Suspension repair in Detroit for clunks, poor control, and uneven tire wear. Ask Sales & Service about shocks, struts, steering, and alignment checks.",
    heroTitle: "Suspension Repair in Detroit for a Steadier Ride",
    heroText: "Inspection and repair for shocks, struts, steering, and related parts when the ride feels loose or rough.",
    imageKey: "suspension",
    intro: "Suspension wear changes more than comfort. It can affect control and tire wear. We inspect the related parts, explain what we find, and discuss the repair before work begins.",
    signs: ["Clunking over bumps", "Nose-diving or excessive bouncing", "A loose or wandering steering feel", "Uneven tire wear after a road impact"],
    work: [
      { title: "Shocks & struts", text: "Inspection for leakage, wear, mounting concerns, and reduced control." },
      { title: "Steering & suspension", text: "Check related joints, bushings, springs, and linkages instead of replacing by guesswork." },
      { title: "Post-repair alignment", text: "When repairs change suspension geometry, an alignment check helps restore the intended angles." },
    ],
    faqs: [
      { question: "Are shocks and struts the same?", answer: "No. They both help control suspension movement, but a strut also forms a structural part of many suspension assemblies." },
      { question: "Can bad suspension wear tires?", answer: "Yes. Worn or loose parts can change wheel control and alignment, contributing to uneven tread wear." },
      { question: "Do struts need to be replaced in pairs?", answer: "It depends on axle condition, mileage, and the vehicle. We explain the findings and options after inspection." },
      { question: "Should alignment follow strut replacement?", answer: "An alignment check is commonly appropriate after suspension work that affects wheel angles. The exact need depends on the vehicle and repair." },
    ],
  },
  {
    slug: "wheel-alignment",
    path: "/services/wheel-alignment",
    name: "Wheel alignment",
    navName: "Wheel Alignment",
    primaryKeyword: "wheel alignment Detroit",
    title: "Wheel Alignment Detroit | Sales & Service",
    description: "Wheel alignment in Detroit for pulling, crooked steering, and uneven tread wear. Call Sales & Service on Van Dyke to discuss an alignment inspection.",
    heroTitle: "Wheel Alignment in Detroit for Straighter Driving",
    heroText: "Alignment checks for pulling, off-center steering, and uneven wear on daily vehicles and work trucks.",
    imageKey: "alignment",
    intro: "An alignment adjusts suspension angles, not the tires themselves. We look at the vehicle's condition first because loose or damaged parts can prevent a useful adjustment.",
    signs: ["The vehicle pulls on a level road", "The steering wheel sits off-center", "Tread wears more on one edge", "You recently hit a pothole or curb"],
    work: [
      { title: "Alignment inspection", text: "Review tire wear, steering feel, and suspension condition before discussing alignment settings." },
      { title: "Angle adjustment", text: "Where the vehicle allows, camber, caster, and toe are brought toward the manufacturer's specifications." },
      { title: "Related repairs", text: "Worn parts or uneven tires may need attention before alignment can deliver a lasting result." },
    ],
    faqs: [
      { question: "Is wheel balancing the same as alignment?", answer: "No. Balancing corrects weight distribution around the wheel and tire. Alignment adjusts suspension angles that guide how the vehicle tracks." },
      { question: "Can a pothole knock a car out of alignment?", answer: "A hard impact can change alignment or damage related parts. Pulling, new vibration, or fresh uneven wear deserves an inspection." },
      { question: "Will alignment fix steering-wheel vibration?", answer: "Not always. Vibration can also come from wheel balance, tire damage, or worn parts, so the symptom needs diagnosis first." },
      { question: "How often should alignment be checked?", answer: "Check after a significant impact, suspension work, new pulling, or uneven wear. Your vehicle's service guidance may suggest additional intervals." },
    ],
  },
  {
    slug: "brakes",
    path: "/services/brakes",
    name: "Brake repair",
    navName: "Brake Repair",
    primaryKeyword: "brake repair Detroit",
    title: "Brake Repair Detroit | Sales & Service",
    description: "Brake repair in Detroit for noise, vibration, and pedal changes. Call Sales & Service for an inspection of pads, rotors, fluid, and related components.",
    heroTitle: "Brake Repair in Detroit for Confident Stops",
    heroText: "Inspection-first brake service for noise, vibration, pedal changes, and visible wear.",
    imageKey: "brakes",
    intro: "Brake symptoms can have several causes. We inspect the system before recommending parts so the repair addresses the noise, pedal feel, or performance change you noticed.",
    signs: ["Squealing or grinding while braking", "Pedal pulsation or steering vibration", "A soft, low, or changing pedal", "The vehicle pulls during braking"],
    work: [
      { title: "Brake inspection", text: "Review pads, rotors, hardware, visible hydraulics, and the symptoms you report." },
      { title: "Pads & rotors", text: "Measurements and condition guide whether parts can remain in service or need replacement." },
      { title: "System repair", text: "Address the diagnosed concern, from hardware to hydraulic components, with the scope explained first." },
    ],
    faqs: [
      { question: "Is grinding when braking urgent?", answer: "Yes. Grinding can indicate severely worn friction material or contact that may damage other parts. Arrange an inspection promptly and avoid unnecessary driving." },
      { question: "Do brakes always need new rotors?", answer: "No. Rotor condition, thickness, surface, and manufacturer specifications determine whether replacement is needed." },
      { question: "Why does my brake pedal feel soft?", answer: "A soft pedal can have hydraulic or mechanical causes and should be inspected. A sudden major change can make the vehicle unsafe to drive." },
      { question: "How long do brake pads last?", answer: "There is no universal mileage. Vehicle weight, traffic, driving style, parts, and maintenance all affect wear." },
    ],
  },
  {
    slug: "tire-repair",
    path: "/services/tire-repair",
    name: "Tire repair & flat fix",
    navName: "Tire Repair",
    primaryKeyword: "tire repair Detroit",
    title: "Tire Repair Detroit | Flat Tire Inspection",
    description: "Tire repair in Detroit for punctures and pressure loss. Sales & Service inspects the damage first to determine whether a safe flat repair is possible.",
    heroTitle: "Tire Repair in Detroit That Gets You Rolling",
    heroText: "Puncture and pressure-loss inspections with repair only when the tire's condition and injury allow it.",
    imageKey: "tireRepair",
    intro: "A nail does not always mean a new tire, but not every puncture is repairable. We check the injury location, size, and the tire's condition before recommending a fix.",
    signs: ["The tire-pressure warning stays on", "One tire repeatedly loses pressure", "You can see a nail or screw", "The tire looks low after sitting"],
    work: [
      { title: "Leak inspection", text: "Check tread, sidewall, valve area, and wheel for the source of pressure loss." },
      { title: "Proper repair", text: "If repairable, use a method suited to the injury after removing and inspecting the tire." },
      { title: "Replacement guidance", text: "Sidewall damage, large injuries, or run-flat damage may make replacement the safer choice." },
    ],
    faqs: [
      { question: "Can every flat tire be repaired?", answer: "No. Injury size and location, sidewall condition, previous repairs, and whether the tire was driven flat all matter." },
      { question: "Is a plug alone enough?", answer: "A proper repair depends on the injury and accepted repair procedure. An internal inspection is important because outside appearance can hide damage." },
      { question: "Can I drive on a tire with low pressure?", answer: "Driving underinflated can damage the tire and affect control. If the tire is rapidly losing pressure or looks flat, avoid driving and call for guidance." },
      { question: "Why does my tire lose pressure overnight?", answer: "A puncture, valve issue, bead leak, wheel damage, or temperature change could be involved. An inspection identifies the cause." },
    ],
  },
  {
    slug: "auto-repair",
    path: "/services/auto-repair",
    name: "Auto repair & maintenance",
    navName: "Auto Repair",
    primaryKeyword: "auto repair Detroit",
    title: "Auto Repair Detroit | Sales & Service",
    description: "Auto repair in Detroit for diagnostics, maintenance, heating, cooling, steering, and truck repair. Call Sales & Service to discuss your vehicle's symptoms.",
    heroTitle: "Auto Repair in Detroit, Explained Before Work Starts",
    heroText: "Diagnostics, maintenance, and mechanical repair for cars and trucks from a long-standing family-operated shop.",
    imageKey: "diagnostics",
    intro: "A warning light or new noise is the start of a diagnosis, not a parts list. We work from the symptom and inspection findings, then explain the recommended next step.",
    signs: ["A warning light stays on", "The engine runs rough or struggles to start", "New noises, leaks, or odors appear", "Routine maintenance is overdue"],
    work: [
      { title: "Diagnostics", text: "Use symptoms, inspection, and appropriate testing to narrow the cause before repair." },
      { title: "Maintenance", text: "Plan service around the vehicle manufacturer schedule, age, mileage, and actual condition." },
      { title: "Mechanical repair", text: "Published capabilities include heating and cooling, starting, charging, steering, suspension, and truck repair." },
    ],
    faqs: [
      { question: "Do you work on both cars and trucks?", answer: "Yes. The shop publishes auto and truck repair services. Call with the vehicle and symptom to confirm the right appointment." },
      { question: "Can I request maintenance without a warning light?", answer: "Yes. Bring your service history if available. Maintenance can be planned from the owner's schedule and the vehicle's current condition." },
      { question: "Does a scan always identify the failed part?", answer: "No. A diagnostic code points to a system or condition. Testing is often needed to distinguish a failed part from wiring, mechanical, or control issues." },
      { question: "What should I bring to my visit?", answer: "Bring the vehicle, service records if available, and a short description of when the symptom occurs, including sounds, smells, or warning messages." },
    ],
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
