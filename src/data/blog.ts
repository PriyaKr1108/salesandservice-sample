export type BlogLink = { to: string; label: string };
export type BlogSource = { publisher: string; title: string; url: string };
export type BlogSection = {
  heading: string;
  paragraphs: string[];
  link?: BlogLink;
  source?: number;
};
export type BlogPost = {
  slug: string;
  title: string;
  heroTitle: string;
  description: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  imageKey: string;
  primaryKeyword: string;
  sections: BlogSection[];
  sources: BlogSource[];
  faqs: { question: string; answer: string }[];
};

const NHTSA_TIRES = { publisher: "NHTSA", title: "TireWise: tire safety ratings and awareness", url: "https://www.nhtsa.gov/vehicle-safety/tires" };
const AAA_POTHOLES = { publisher: "AAA Automotive", title: "How to avoid pothole damage", url: "https://www.aaa.com/autorepair/articles/how-to-avoid-pothole-damage" };
const DETROIT_POTHOLES = { publisher: "City of Detroit", title: "Pothole repair and street maintenance contacts", url: "https://detroitmi.gov/departments/department-public-works/street-maintenance/pothole-repair" };
const AAA_ALIGNMENT = { publisher: "AAA Automotive", title: "Wheel balance vs. alignment", url: "https://www.aaa.com/autorepair/articles/wheel-balance-vs-alignment-whats-the-difference-and-why-it-matters" };
const AAA_PRESSURE = { publisher: "AAA Automotive", title: "Ideal tire pressure and maintenance", url: "https://www.aaa.com/autorepair/articles/what-is-the-ideal-car-tire-pressure-and-how-to-maintain-it" };
const AAA_TREAD = { publisher: "AAA Automotive", title: "When to replace tires: check your tread", url: "https://www.aaa.com/autorepair/articles/when-to-replace-tires-check-your-tread" };
const AAA_ROTATION = { publisher: "AAA Automotive", title: "Why tire rotation matters", url: "https://www.aaa.com/autorepair/articles/tire-rotation-why-it-is-important-and-how-to-do-it" };
const AAA_BRAKES = { publisher: "AAA Automotive", title: "Ways to know you may need new brakes", url: "https://www.aaa.com/autorepair/articles/11-ways-to-know-you-may-need-new-brakes" };
const AAA_MAINTENANCE = { publisher: "AAA Automotive", title: "Time-stamped car maintenance checklist", url: "https://www.aaa.com/autorepair/articles/time-stamped-car-maintenance-checklist" };
const NHTSA_WINTER = { publisher: "NHTSA", title: "Winter weather driving and vehicle preparation", url: "https://www.nhtsa.gov/winter-driving-tips" };
const NHTSA_RECALLS = { publisher: "NHTSA", title: "Vehicle and equipment recall lookup", url: "https://www.nhtsa.gov/recalls" };
const DETROIT_STREETS = { publisher: "City of Detroit", title: "Street maintenance, snow, and ice operations", url: "https://detroitmi.gov/departments/department-public-works/street-maintenance" };
const AAA_SUMMER = { publisher: "AAA Automotive", title: "Prepare your car for summer travel", url: "https://www.aaa.com/autorepair/articles/prepare-your-car-for-summer-travel" };

export const blogPosts: BlogPost[] = [
  {
    slug: "detroit-pothole-alignment-suspension-guide",
    title: "Detroit Potholes: A Driver's Guide to Tires, Alignment and Suspension",
    heroTitle: "What a Detroit Pothole Can Do to Your Car",
    description: "Learn what Detroit potholes can do to tires, wheels, alignment, and suspension, which symptoms matter, and when to schedule a professional inspection.",
    excerpt: "A practical inspection path for the pull, shake, or pressure loss that follows a hard road impact.",
    category: "Detroit driving",
    date: "2026-12-11",
    readTime: "7 min read",
    imageKey: "alignment",
    primaryKeyword: "Detroit pothole damage",
    sections: [
      { heading: "Start with the symptoms, not a parts list", paragraphs: ["A pothole impact can bend a wheel, damage a tire, change alignment, or strain suspension parts. Sometimes the driver notices immediately. At other times, a slow leak or uneven wear appears days later.", "Write down when the pull, shake, or noise started and which wheel struck the hole. That small detail helps an inspection focus on the right corner without assuming every related part has failed."], source: 0, link: { to: "/services/auto-repair", label: "Start with an auto repair inspection" } },
      { heading: "Check the tire and wheel first", paragraphs: ["Look for a bulge, cut, exposed cord, low pressure, or a visibly bent rim. Do not pull a nail or other object from the tread before the tire can be inspected; it may be slowing the leak.", "A sidewall bulge or rapid pressure loss calls for caution. Driving on the damaged tire can make the outcome worse. Use the spare only within its stated limits and arrange an inspection."], source: 1, link: { to: "/services/tire-repair", label: "See when flat tire repair is possible" } },
      { heading: "Pulling and an off-center wheel point to alignment", paragraphs: ["Alignment describes suspension angles. If the steering wheel was straight before the impact and now sits turned on a level road, the angles or related parts may have changed.", "A wheel alignment is not a cure for every vibration. Balance, tire damage, and worn components can create similar complaints. Inspection separates those causes before adjustment."], source: 2, link: { to: "/services/wheel-alignment", label: "Read about wheel alignment in Detroit" } },
      { heading: "New clunks deserve a suspension check", paragraphs: ["A sound that repeats over bumps can involve a joint, bushing, spring, strut, or mounting point. Excessive bouncing and reduced control matter too, even when no single part looks obviously broken.", "The best repair is the one tied to a finding. Replacing parts because they seem likely can leave the original problem in place."], source: 0 },
      { heading: "Reporting the hole helps the next driver", paragraphs: ["Detroit provides street-repair reporting through Improve Detroit and a public phone line. The responsible agency depends on the road; freeways and some major routes are handled by state or county agencies.", "Document the location only when you can do so safely. Avoid stopping in a travel lane or stepping into traffic for a photograph."], source: 2 },
    ],
    sources: [NHTSA_TIRES, AAA_POTHOLES, DETROIT_POTHOLES],
    faqs: [
      { question: "Should I drive after hitting a large pothole?", answer: "If the tire is losing pressure, the steering changes, or the vehicle vibrates heavily, stop somewhere safe and call for guidance. A short visual check may reveal damage that makes driving unwise." },
      { question: "Can one pothole damage both a tire and alignment?", answer: "Yes. The same impact can affect the tire, wheel, alignment, and suspension, so related symptoms should be inspected together." },
    ],
  },
  {
    slug: "wheel-alignment-vs-balancing",
    title: "Wheel Alignment vs. Balancing: Which Symptom Do You Have?",
    heroTitle: "Alignment or Balance? Start With the Symptom",
    description: "Wheel alignment and balancing solve different problems. Learn which symptoms point to each and why Detroit drivers should inspect tires and suspension too.",
    excerpt: "Pulling and shaking are different clues. Here is how to describe them clearly at the shop.",
    category: "Alignment",
    date: "2026-12-11",
    readTime: "5 min read",
    imageKey: "alignment",
    primaryKeyword: "wheel alignment vs balancing",
    sections: [
      { heading: "Alignment changes suspension angles", paragraphs: ["Alignment concerns the direction and angle of the wheels relative to the vehicle and road. A pull, off-center steering wheel, or edge-focused tread wear can point toward an alignment issue.", "Loose suspension parts can prevent a stable setting. That is why an alignment should begin with a condition check rather than an immediate adjustment."], source: 0, link: { to: "/services/wheel-alignment", label: "Explore wheel alignment service" } },
      { heading: "Balancing corrects uneven weight distribution", paragraphs: ["Small weights bring the wheel and tire assembly into balance. A common clue is vibration that becomes noticeable within a particular speed range, sometimes through the steering wheel and sometimes through the seat.", "A lost weight, uneven tire wear, or a damaged tire can disturb balance. The vibration pattern helps, but it does not replace inspection."], source: 0 },
      { heading: "A vibration is not automatically a balance issue", paragraphs: ["Brake pulsation, wheel damage, loose parts, and tire defects can also shake. Note whether the vibration happens while cruising, braking, accelerating, or crossing bumps.", "That one distinction can save time. Vibration only during braking points the inspection in a different direction than vibration at a steady highway speed."], source: 1, link: { to: "/services/brakes", label: "Review brake vibration symptoms" } },
      { heading: "Tread wear records the history", paragraphs: ["Wear on one edge, cupping, or a difference between tires can reflect inflation, alignment, suspension, rotation history, or driving conditions. The pattern is evidence, not a stand-alone diagnosis.", "Bring service records if you have them. A recent rotation, impact, or suspension repair gives the pattern useful context."], source: 2, link: { to: "/tires", label: "Compare tire care and replacement options" } },
      { heading: "The useful appointment starts with your description", paragraphs: ["Say when the symptom occurs, how fast you are traveling, and whether it changes while braking. Mention any recent pothole or curb impact.", "A clear description plus an inspection is more useful than asking for a particular service before the cause is known."], source: 0 },
    ],
    sources: [AAA_ALIGNMENT, AAA_BRAKES, NHTSA_TIRES],
    faqs: [
      { question: "Does an alignment include wheel balancing?", answer: "They are separate services. Ask for an inspection of the symptom so the shop can determine whether alignment, balancing, or another repair is appropriate." },
      { question: "Can bad tires mimic alignment problems?", answer: "Yes. Uneven wear, damage, or construction problems in a tire can contribute to pulling or vibration." },
    ],
  },
  {
    slug: "flat-tire-repair-or-replace",
    title: "Flat Tire Repair or Replacement: What Decides the Answer?",
    heroTitle: "Can This Flat Tire Be Repaired Safely?",
    description: "Learn which punctures may be repairable, why sidewall damage matters, and when a flat tire should be replaced instead of patched or plugged.",
    excerpt: "The hole matters, but so do its location, the tire's condition, and whether you drove on it flat.",
    category: "Tire repair",
    date: "2026-12-11",
    readTime: "5 min read",
    imageKey: "tireRepair",
    primaryKeyword: "flat tire repair near me",
    sections: [
      { heading: "The inside inspection matters", paragraphs: ["A tire can look simple from the outside and still have internal damage. Removing it from the wheel lets the inspector check the liner, the injury path, and areas hidden by the rim.", "Driving with very low pressure creates heat and flexing that can turn a small puncture into a larger replacement decision."], source: 0, link: { to: "/services/tire-repair", label: "Read about flat tire inspection" } },
      { heading: "Location changes the repair decision", paragraphs: ["A straightforward tread puncture is different from damage in the sidewall or shoulder. Those outer areas flex heavily, and accepted repair procedures limit which injuries can be repaired.", "The size of the injury and previous repairs matter as well. A shop should inspect rather than promise a repair over the phone."], source: 0 },
      { heading: "A pressure warning is not a diagnosis", paragraphs: ["The warning light tells you pressure is low, not why. A nail, valve leak, bead leak, wheel damage, or temperature change could be responsible.", "Check the vehicle's door placard or owner's manual for the recommended pressure. The maximum printed on the tire sidewall is not the everyday target."], source: 1, link: { to: "/tires", label: "See tire replacement and rotation options" } },
      { heading: "Replacement should match the vehicle's needs", paragraphs: ["If replacement is necessary, consider the tread depth of the other tires and the vehicle manufacturer's guidance, especially on all-wheel-drive vehicles.", "One replacement may be appropriate in some cases. In others, a closer tread match or additional tires may be the better answer."], source: 2 },
      { heading: "Slow down before the tire fails", paragraphs: ["A rapidly leaking or visibly flat tire should not be driven to the shop. Move to a safe location and call for guidance.", "For semi-truck tire emergencies, the shop lists 24-hour road service. Coverage and response availability are confirmed when you call."], link: { to: "/roadside-assistance", label: "Read about semi-truck tire road service" } },
    ],
    sources: [NHTSA_TIRES, AAA_PRESSURE, AAA_TREAD],
    faqs: [
      { question: "Can a sidewall puncture be plugged?", answer: "Sidewall injuries are generally not treated like straightforward tread punctures. Have the tire inspected and expect replacement to be the likely safety-focused recommendation." },
      { question: "Should I remove a screw from my tire?", answer: "Leave it in place until the tire can be inspected. Removing it can accelerate pressure loss." },
    ],
  },
  {
    slug: "new-vs-used-tires-detroit",
    title: "New vs. Used Tires in Detroit: How to Compare Condition",
    heroTitle: "New or Used Tires? Compare More Than Price",
    description: "Compare new and used tires in Detroit by tread, age, casing, fit, and driving needs. Learn what to inspect before choosing a budget-friendly tire.",
    excerpt: "A useful tire decision includes condition, vehicle fit, and expected use, not just the price on day one.",
    category: "Tires",
    date: "2026-12-11",
    readTime: "6 min read",
    imageKey: "tires",
    primaryKeyword: "used tires Detroit",
    sections: [
      { heading: "Begin with the correct size and load needs", paragraphs: ["The vehicle placard and owner's manual are the starting point for size, inflation, and load information. A tire that physically fits the wheel is not automatically the right specification for the vehicle.", "Work vans and trucks deserve special attention to load demands. Tell the shop how the vehicle is used rather than shopping by size alone."], source: 0, link: { to: "/truck-tires", label: "Review commercial truck tire service" } },
      { heading: "Tread depth is only one part of condition", paragraphs: ["Measure across several grooves and around the tire. Uneven readings can reveal wear that a single quick check misses.", "Look for cuts, bulges, exposed material, improper repairs, and signs of aging. A low price does not make a compromised casing a good value."], source: 1, link: { to: "/tires", label: "Explore new and used tires in Detroit" } },
      { heading: "Think about the remaining tires", paragraphs: ["A replacement works with the tires already on the vehicle. Similar tread depth and appropriate specifications help maintain predictable behavior, with extra consideration for all-wheel-drive systems.", "If the other tires are near the end of their useful life, compare the cost of one tire now with a more complete plan."], source: 2 },
      { heading: "Used can be practical when inspection supports it", paragraphs: ["A carefully inspected used tire can suit a limited budget or a short-term need. The key word is inspected: tread alone does not tell the whole story.", "Ask what was checked and why the tire is considered suitable for your vehicle. A clear answer is more useful than a generic promise."], source: 0 },
      { heading: "Make the next tire last longer", paragraphs: ["Correct inflation, rotation, balance, and alignment all influence wear. Detroit impacts and winter pressure changes make regular checks worthwhile.", "After installation, pay attention to vibration, pulling, and pressure warnings. Early investigation can protect the purchase."], source: 1, link: { to: "/blog/tire-rotation-schedule", label: "Build a practical tire rotation schedule" } },
    ],
    sources: [NHTSA_TIRES, AAA_TREAD, AAA_MAINTENANCE],
    faqs: [
      { question: "Are used tires always cheaper in the long run?", answer: "Not always. Remaining tread, condition, and how well the tire matches the vehicle affect value. Compare expected use, not just purchase price." },
      { question: "What should I ask before buying a used tire?", answer: "Ask about tread across the tire, age, casing and sidewall condition, previous repairs, and whether its specifications suit your vehicle." },
    ],
  },
  {
    slug: "semi-truck-tire-road-service-detroit",
    title: "Semi-Truck Tire Trouble in Detroit: What to Tell Road Service",
    heroTitle: "A Better Semi Tire Road-Service Call",
    description: "A practical guide for Detroit semi-truck drivers needing tire road service: location, tire size, axle position, damage, load, and safety details to share.",
    excerpt: "The right details help the shop understand the tire, truck, and roadside situation before dispatch is discussed.",
    category: "Commercial trucks",
    date: "2026-12-11",
    readTime: "5 min read",
    imageKey: "roadside",
    primaryKeyword: "semi truck tire repair Detroit",
    sections: [
      { heading: "Make the scene safe before gathering details", paragraphs: ["Move away from traffic when possible and follow your company's emergency procedure. Do not inspect a tire while standing in an exposed travel lane.", "Use the exact location, nearby exit, direction of travel, and any access restrictions. A dropped pin can help, but a clear description still matters."], source: 0, link: { to: "/roadside-assistance", label: "Call for semi-truck tire road service" } },
      { heading: "Identify the tire and its position", paragraphs: ["Share the tire size and whether the problem involves a steer, drive, or trailer position. If safe, note whether one tire or a dual assembly is affected.", "A photo may help after the vehicle is secure. Never approach a damaged tire that shows signs of heat or an unstable sidewall."], source: 1 },
      { heading: "Describe what happened", paragraphs: ["A puncture, blowout, slow leak, or road impact creates a different service picture. Mention whether the truck was driven after pressure loss and whether the wheel appears damaged.", "The shop can only decide repair versus replacement after inspection. Roadside convenience never changes the limits imposed by casing and injury condition."], source: 1, link: { to: "/services/tire-repair", label: "Understand tire repair limits" } },
      { heading: "Include load and operating constraints", paragraphs: ["Tell the shop whether the tractor is loaded, attached to a trailer, or carrying time-sensitive freight. Those details affect the conversation about safe next steps.", "Also provide a reliable callback number and fleet contact if another person authorizes work."], source: 2, link: { to: "/fleet", label: "Explore fleet repair support" } },
      { heading: "Confirm coverage and availability directly", paragraphs: ["Sales & Service lists 24-hour road service for semi-truck tire repairs. Call (313) 365-8560 for current response availability and the service area around your location.", "Do not assume every breakdown is covered or every repair can be completed roadside. The call establishes what is possible for that truck and location."], source: 2 },
    ],
    sources: [NHTSA_WINTER, NHTSA_TIRES, AAA_MAINTENANCE],
    faqs: [
      { question: "Is 24-hour road service for cars too?", answer: "The published emergency listing specifically identifies semi-truck tire repairs. Passenger-vehicle drivers should call to ask what help is available rather than assume roadside coverage." },
      { question: "What is the most important roadside detail?", answer: "Safety comes first. After that, provide an exact location and a reliable callback number, followed by tire and truck details." },
    ],
  },
  {
    slug: "brake-noise-vibration-guide",
    title: "Brake Noise and Vibration: What Detroit Drivers Should Note",
    heroTitle: "What Your Brake Noise Is Telling You",
    description: "Squealing, grinding, a soft pedal, or vibration can point to different brake concerns. Learn what to note and when to arrange a brake inspection.",
    excerpt: "When the sound or pedal change happens can be as useful as the noise itself.",
    category: "Brakes",
    date: "2026-12-11",
    readTime: "5 min read",
    imageKey: "brakes",
    primaryKeyword: "brake repair symptoms",
    sections: [
      { heading: "Grinding deserves prompt attention", paragraphs: ["A grinding sound can indicate severely worn friction material or contact between parts that should not touch. Continuing to drive may increase damage and reduce braking performance.", "A sudden change in pedal feel or braking ability is more than an inconvenience. Stop somewhere safe and seek professional guidance."], source: 0, link: { to: "/services/brakes", label: "Arrange a brake repair inspection" } },
      { heading: "Squeal has more than one possible cause", paragraphs: ["Wear indicators can create a high-pitched warning. Moisture, dust, hardware, glazing, or the friction material itself can also produce noise.", "Note whether it happens on the first stops of the morning, at low speed, or every time you brake. That pattern helps narrow the inspection."], source: 0 },
      { heading: "Vibration while braking is a separate clue", paragraphs: ["If the pedal or steering wheel pulses mainly during braking, mention that clearly. A steady-speed vibration without braking points toward a different set of possibilities.", "Rotor condition is one possibility, but tires, wheels, and suspension should not be ignored when the symptom description does not match."], source: 1, link: { to: "/services/wheel-alignment", label: "Compare alignment and vibration clues" } },
      { heading: "A soft pedal is not a wait-and-see symptom", paragraphs: ["A low or spongy pedal can indicate a hydraulic or mechanical concern. If the pedal behavior changes suddenly, the vehicle may not be safe to drive.", "Avoid repeated pumping as a substitute for diagnosis. Arrange an inspection and describe exactly how the pedal changed."], source: 0 },
      { heading: "Inspection should precede the parts decision", paragraphs: ["Pads and rotors are measured and inspected in context. Hardware, hoses, fluid condition, and other components may matter to the same symptom.", "There is no honest universal brake-pad mileage. Traffic, vehicle weight, driving style, and parts all change wear."], source: 2, link: { to: "/book", label: "Request a brake appointment" } },
    ],
    sources: [AAA_BRAKES, AAA_ALIGNMENT, AAA_SUMMER],
    faqs: [
      { question: "Can I drive with grinding brakes?", answer: "Grinding can indicate significant wear and possible damage. Minimize driving and contact a repair shop promptly for safety guidance." },
      { question: "Why do my brakes squeal only in the morning?", answer: "Overnight moisture can create temporary noise, but persistent or repeated squeal also deserves inspection for wear and hardware issues." },
    ],
  },
  {
    slug: "strut-replacement-signs",
    title: "Strut Replacement Signs: Bouncing, Clunks and Uneven Wear",
    heroTitle: "When Struts Stop Controlling the Ride",
    description: "Learn common strut and suspension symptoms, including bouncing, clunks, uneven tire wear, and poor control after Detroit pothole impacts.",
    excerpt: "Ride comfort is only part of the story. Suspension condition also affects control and tires.",
    category: "Suspension",
    date: "2026-12-11",
    readTime: "5 min read",
    imageKey: "suspension",
    primaryKeyword: "strut replacement Detroit",
    sections: [
      { heading: "A strut does more than soften bumps", paragraphs: ["On many vehicles, the strut is a structural suspension component as well as a damper. Wear can change how consistently the tire stays controlled over the road.", "Shocks and struts are related but not identical. The vehicle design determines which parts it uses and what replacement involves."], source: 0, link: { to: "/services/suspension", label: "Explore suspension and strut repair" } },
      { heading: "Listen for repetition, not one isolated sound", paragraphs: ["A repeatable clunk over a certain kind of bump is useful evidence. Excessive bouncing after a bump, nose-diving, and a loose feeling can add to the picture.", "Noises can also come from joints, bushings, mounts, or loose items. A sound alone cannot identify a strut."], source: 0 },
      { heading: "Read the tire wear", paragraphs: ["Cupped or uneven tread can appear when the suspension no longer controls the tire consistently. Alignment and inflation can contribute to wear too, so the whole pattern matters.", "Replacing tires without addressing the underlying cause can allow the pattern to return."], source: 1, link: { to: "/tires", label: "Inspect uneven tires and replacement options" } },
      { heading: "Alignment belongs in the conversation", paragraphs: ["Some strut and suspension repairs alter wheel angles. An alignment check helps confirm that the repaired vehicle tracks as intended.", "Alignment cannot compensate for loose or worn parts. Those issues need to be resolved first."], source: 2, link: { to: "/services/wheel-alignment", label: "See when alignment follows suspension work" } },
      { heading: "Choose the repair from inspection findings", paragraphs: ["Mileage alone does not condemn a strut. Condition, leakage, mounts, related parts, and the driver's symptoms all belong in the decision.", "Ask what was found and whether axle-pair replacement is appropriate for your vehicle. The answer should refer to its condition and design, not a universal rule."], source: 0 },
    ],
    sources: [AAA_POTHOLES, NHTSA_TIRES, AAA_ALIGNMENT],
    faqs: [
      { question: "Can a bad strut cause uneven tire wear?", answer: "Yes, reduced wheel control can contribute to uneven wear. Alignment, inflation, and other suspension parts should also be checked." },
      { question: "Is a clunk always a strut?", answer: "No. Mounts, joints, bushings, springs, and other components can make similar sounds. Inspection identifies the source." },
    ],
  },
  {
    slug: "detroit-winter-tire-pressure",
    title: "Detroit Winter Tire Pressure: A Cold-Weather Checklist",
    heroTitle: "Cold Air Changes More Than Tire Pressure",
    description: "Prepare tires and brakes for Detroit winter with pressure, tread, battery, visibility, and safe-driving checks based on NHTSA and local guidance.",
    excerpt: "A short cold-weather routine can catch low pressure and worn tread before a dark commute.",
    category: "Seasonal care",
    date: "2026-12-11",
    readTime: "5 min read",
    imageKey: "tires",
    primaryKeyword: "Detroit winter tire pressure",
    sections: [
      { heading: "Use the vehicle placard, not the sidewall maximum", paragraphs: ["Cold weather can reduce tire pressure. Check when the tires are cold and use the pressure recommended on the driver-side door placard or in the owner's manual.", "The number molded on the tire is a maximum for the tire, not the vehicle's everyday recommendation. Remember the spare if your vehicle has one."], source: 0, link: { to: "/tires", label: "Get help with tire condition and pressure" } },
      { heading: "Tread matters before the first storm", paragraphs: ["Worn tread reduces the tire's ability to manage water and slush. Inspect every groove rather than relying on a quick look at the outer edge.", "Uneven wear can also reveal an alignment, suspension, or rotation issue worth addressing before winter driving becomes more demanding."], source: 1 },
      { heading: "Winter roads reward extra space", paragraphs: ["NHTSA advises slower speeds and greater following distance on slick surfaces. Tires cannot cancel the physics of ice, even when they are in good condition.", "Give snowplows room and clear snow from windows, lights, and the roof before driving. Preparation includes visibility, not just the vehicle's mechanics."], source: 0 },
      { heading: "Detroit maintenance routes vary by road", paragraphs: ["Detroit's street department distinguishes city roads from routes handled by county or state agencies. During snow events, major thoroughfares receive different treatment from residential streets.", "A familiar commute can change quickly. Check conditions and allow time for a less direct route if needed."], source: 2, link: { to: "/blog/detroit-pothole-alignment-suspension-guide", label: "Prepare for winter pothole damage" } },
      { heading: "Do not ignore a new winter symptom", paragraphs: ["A pressure light that returns, a new vibration, or grinding brakes deserves attention even when schedules are busy.", "Addressing a small issue early may prevent a roadside stop in much worse conditions."], link: { to: "/book", label: "Request a winter vehicle check" } },
    ],
    sources: [NHTSA_WINTER, AAA_TREAD, DETROIT_STREETS],
    faqs: [
      { question: "Why does my tire light come on in cold weather?", answer: "Colder temperatures can lower tire pressure. Check all tires when cold and inflate to the vehicle placard recommendation, then inspect if the warning returns." },
      { question: "Are winter tires necessary in Detroit?", answer: "That depends on your vehicle, driving, and conditions. Whatever tire type you use, tread condition, correct pressure, and cautious winter driving remain essential." },
    ],
  },
  {
    slug: "fleet-maintenance-plan-detroit",
    title: "A Practical Fleet Maintenance Plan for Detroit Work Vehicles",
    heroTitle: "Keep Fleet Service Tied to Real Vehicle Use",
    description: "Build a Detroit fleet maintenance routine around mileage, duty cycle, inspections, tire condition, driver reports, and clear service authorization.",
    excerpt: "A useful plan combines scheduled care with the daily clues drivers are first to notice.",
    category: "Fleet",
    date: "2026-12-11",
    readTime: "6 min read",
    imageKey: "fleet",
    primaryKeyword: "fleet maintenance Detroit",
    sections: [
      { heading: "Start with the manufacturer's schedule", paragraphs: ["Each vehicle needs a baseline based on its own guidance, age, mileage, and equipment. A single calendar for unlike vehicles can miss important differences.", "Then account for duty cycle. Frequent starts, heavy loads, long idling, and rough roads may justify a more attentive inspection rhythm."], source: 0, link: { to: "/fleet", label: "Explore Detroit fleet repair support" } },
      { heading: "Give drivers a simple reporting routine", paragraphs: ["Drivers are closest to new noises, warning lights, steering changes, and pressure loss. A short daily report is often more useful than a long form completed weeks later.", "Record the vehicle, date, symptom, and operating conditions. Photos are helpful only when they can be taken safely."], source: 0 },
      { heading: "Track tires by position and condition", paragraphs: ["Fleet tire records become more useful when they include axle position, size, tread observations, pressure issues, and service history. Patterns across vehicles can reveal route or maintenance concerns.", "A commercial tire inspection should consider the work the vehicle does, not just whether tread remains."], source: 1, link: { to: "/truck-tires", label: "Review commercial truck tire service" } },
      { heading: "Plan authorizations before a breakdown", paragraphs: ["Decide who can approve inspections, repairs, and after-hours tire calls. Keep that contact information with the driver and the fleet coordinator.", "A clear approval path reduces confusion without promising a repair price before the vehicle has been inspected."], source: 2 },
      { heading: "Prepare for the tire call you cannot schedule", paragraphs: ["For semi-truck tire failures, keep the shop's road-service number available. Location, tire size, axle position, load status, and callback details should be easy for the driver to provide.", "Sales & Service lists 24-hour road service for semi-truck tire repairs and confirms current availability by phone."], link: { to: "/roadside-assistance", label: "Save the semi-truck road-service details" } },
    ],
    sources: [AAA_MAINTENANCE, NHTSA_TIRES, NHTSA_RECALLS],
    faqs: [
      { question: "Should every fleet vehicle follow the same interval?", answer: "Use the manufacturer's schedule and adjust the inspection plan for vehicle type, duty cycle, condition, and operating environment." },
      { question: "What belongs in a driver defect report?", answer: "Record the vehicle, date, symptom, operating conditions, and any warning messages. Include safe photos when useful." },
    ],
  },
  {
    slug: "tire-rotation-schedule",
    title: "Tire Rotation: How to Build a Schedule That Fits Your Car",
    heroTitle: "Make Tire Rotation Part of the Plan",
    description: "Learn why tire rotation matters, where to find the right interval and pattern, and how alignment, pressure, and Detroit driving affect tire wear.",
    excerpt: "The owner's manual leads. Wear patterns and driving conditions help refine what to watch between visits.",
    category: "Maintenance",
    date: "2026-12-11",
    readTime: "5 min read",
    imageKey: "maintenance",
    primaryKeyword: "tire rotation near me",
    sections: [
      { heading: "Rotation changes where wear occurs", paragraphs: ["Different axle positions can produce different wear. Rotating tires according to the vehicle's approved pattern helps distribute that wear across the set.", "The goal is even, useful tread life. Rotation cannot repair existing damage or correct every wear pattern already present."], source: 0, link: { to: "/tires", label: "Explore tire rotation and tire options" } },
      { heading: "Start with the owner's manual", paragraphs: ["The vehicle manufacturer provides the correct interval and pattern guidance. Some vehicles use different sizes front and rear or have directional tires, which changes what can be moved where.", "Many vehicles fall within a 5,000–8,000 mile rotation interval, but your own manual and service history should lead the decision."], source: 0 },
      { heading: "Pair rotation with a condition check", paragraphs: ["A rotation visit is a natural time to inspect pressure, tread, sidewalls, and visible suspension concerns. Note where each tire was and what its wear looks like.", "If one tire is wearing differently, simply moving it may hide the evidence without resolving the cause."], source: 1, link: { to: "/services/suspension", label: "Check suspension causes of uneven wear" } },
      { heading: "Alignment is separate but related", paragraphs: ["Rotation does not change suspension angles. If the vehicle pulls or shows edge wear, an alignment inspection may be appropriate.", "Likewise, an alignment does not replace balancing. Describe vibration, pulling, and wear as separate symptoms even when they occur together."], source: 2, link: { to: "/services/wheel-alignment", label: "Read about wheel alignment" } },
      { heading: "Keep a simple record", paragraphs: ["Save the date, mileage, positions used, and any wear observations. That history makes the next inspection more informed.", "Between visits, monthly pressure and tread checks help catch a slow leak or developing pattern before it becomes a surprise."], source: 1 },
    ],
    sources: [AAA_ROTATION, NHTSA_TIRES, AAA_ALIGNMENT],
    faqs: [
      { question: "Can every tire be rotated front to back?", answer: "Not always. Directional tires, staggered sizes, and manufacturer restrictions affect the approved pattern." },
      { question: "Will rotation fix uneven wear?", answer: "Rotation helps distribute future wear but does not remove existing wear or correct the alignment, inflation, or suspension issue that caused it." },
    ],
  },
];

export const getPost = (slug: string) => blogPosts.find((post) => post.slug === slug);
