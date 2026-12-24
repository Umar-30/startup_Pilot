
// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   ArrowRight,
//   Check,
//   CheckCircle2,
//   Users,
//   Target,
//   Rocket,
//   ClipboardCheck,
//   Info,
// } from "lucide-react";

// type Answer = string | number | string[];

// type Question = {
//   id: string;
//   title: string;
//   description?: string;
//   type: "radio" | "number" | "checkbox";
//   options?: string[];
//   required?: boolean;
//   showWhen?: {
//     questionId: string;
//     value: string;
//   };
// };

// type Section = {
//   id: string;
//   title: string;
//   subtitle: string;
//   icon: typeof Users;
//   questions: Question[];
// };

// const sections: Section[] = [
//   {
//     id: "team",
//     title: "Founding Team & Leadership",
//     subtitle: "Tell us about the people, responsibilities and decision-making in your founding team.",
//     icon: Users,
//     questions: [
//       {
//         id: "previous_startup",
//         title: "Before starting this business, had any of the founders previously started or co-founded another startup?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "previous_outcome",
//         title: "What happened to those previous startups?",
//         type: "radio",
//         options: [
//           "At least one achieved a successful exit.",
//           "All previous startups failed or closed.",
//           "Some achieved successful exits while others failed.",
//           "Their outcomes are not known.",
//         ],
//         showWhen: {
//           questionId: "previous_startup",
//           value: "Yes",
//         },
//       },
//       {
//         id: "previous_management",
//         title: "Did any founder have experience managing or operating a previous startup?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "technical_knowledge",
//         title: "Did any founder have technical knowledge relevant to building or developing the startup's product or service?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "technical_involvement",
//         title: "Was any founder personally involved in technical development, engineering, software development, or managing the technical product?",
//         type: "radio",
//         options: ["Yes", "No", "Not applicable"],
//       },
//       {
//         id: "founder_count",
//         title: "How many people were officially involved as startup founders when the business began?",
//         description: "Count founders only, not employees.",
//         type: "number",
//       },
//       {
//         id: "responsibilities",
//         title: "Did each founder have clearly assigned responsibilities?",
//         type: "radio",
//         options: [
//           "Yes, everyone had clearly defined responsibilities.",
//           "Some responsibilities were defined.",
//           "No, responsibilities were mostly unclear.",
//         ],
//       },
//       {
//         id: "activity_ownership",
//         title: "Did founders know who was responsible for important business activities?",
//         type: "radio",
//         options: [
//           "Yes, responsibilities were clear.",
//           "Some activities had clear ownership.",
//           "No, responsibilities were not clearly assigned.",
//         ],
//       },
//       {
//         id: "responsibilities_agreed",
//         title: "Were founders' responsibilities documented or formally agreed upon?",
//         type: "radio",
//         options: ["Yes", "Partially", "No"],
//       },
//       {
//         id: "decision_process",
//         title: "Did your startup have a clear process for making important business decisions?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "decision_authority",
//         title: "Was it clear who had the authority to approve important decisions?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "decision_disagreements",
//         title: "Were disagreements about major decisions handled through an agreed process?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//     ],
//   },

//   {
//     id: "market",
//     title: "Market Understanding",
//     subtitle: "Help us understand how you identified your customers, their problems and the market.",
//     icon: Target,
//     questions: [
//       {
//         id: "problem_identification",
//         title: "How did you initially identify the problem your startup was trying to solve?",
//         type: "radio",
//         options: [
//           "We believed the problem existed but had not checked it with customers.",
//           "We discussed it with potential customers.",
//           "We had people willing to try an early solution.",
//           "We tested an actual prototype with users.",
//         ],
//       },
//       {
//         id: "customer_communication",
//         title: "Did you directly communicate with potential customers to understand their problems?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "prototype_test",
//         title: "Did potential customers actually try or test your early product or service?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "competitor_research",
//         title: "Before launching, did you research other businesses offering similar products or services?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "competitor_identification",
//         title: "Could you identify specific competitors or alternative solutions?",
//         type: "radio",
//         options: [
//           "Yes, we identified specific competitors.",
//           "We knew similar solutions existed but could not identify them clearly.",
//           "We believed there were no competitors.",
//         ],
//       },
//       {
//         id: "competitor_comparison",
//         title: "Did you compare your offering with existing alternatives?",
//         type: "radio",
//         options: ["Yes", "Partially", "No", "Not sure"],
//       },
//       {
//         id: "customer_group",
//         title: "Had you identified the type of customer your startup wanted to serve?",
//         type: "radio",
//         options: ["Yes", "Partially", "No", "Not sure"],
//       },
//       {
//         id: "customer_characteristics",
//         title: "Could you describe your target customers by characteristics such as age group, profession, industry, needs, or location?",
//         type: "radio",
//         options: ["Yes, clearly.", "To some extent.", "No.", "Not sure."],
//       },
//       {
//         id: "customer_needs",
//         title: "Did you understand the main problems or needs of your target customers?",
//         type: "radio",
//         options: ["Yes, clearly.", "Partially.", "No.", "Not sure."],
//       },
//       {
//         id: "problem_solution",
//         title: "Could you clearly explain what problem your product or service solves?",
//         type: "radio",
//         options: ["Yes", "Partially", "No", "Not sure"],
//       },
//       {
//         id: "product_difference",
//         title: "What made your product or service different from existing alternatives?",
//         type: "radio",
//         options: [
//           "Nothing specific; it offered a generally similar solution.",
//           "It offered some identifiable advantages.",
//           "It offered a highly distinctive solution or approach.",
//         ],
//       },
//       {
//         id: "customer_choice",
//         title: "Could you explain why customers should choose your solution instead of competitors?",
//         type: "radio",
//         options: [
//           "No clear reason.",
//           "We had one or more identifiable advantages.",
//           "We had a clearly distinctive value that was difficult to find elsewhere.",
//         ],
//       },
//     ],
//   },

//   {
//     id: "execution",
//     title: "Execution & Resources",
//     subtitle: "Tell us how you planned your activities and managed the resources available to your startup.",
//     icon: Rocket,
//     questions: [
//       {
//         id: "execution_plan",
//         title: "During the startup's first year, how did you plan to turn your idea into an operating business?",
//         type: "radio",
//         options: [
//           "We mainly had an idea without a concrete plan.",
//           "We had a basic plan of activities.",
//           "We had a structured plan with specific milestones.",
//         ],
//       },
//       {
//         id: "planned_activities",
//         title: "Did you have specific tasks or activities planned for product development, launching, or customer acquisition?",
//         type: "radio",
//         options: ["Yes", "Partially", "No", "Not sure"],
//       },
//       {
//         id: "milestones",
//         title: "Did you define milestones or measurable targets for different stages of execution?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "financial_resources",
//         title: "Did your startup have enough financial resources to begin its planned activities?",
//         type: "radio",
//         options: ["Yes", "Partially", "No", "Not sure"],
//       },
//       {
//         id: "people_skills",
//         title: "Did you have access to the people and skills required to execute your plan?",
//         type: "radio",
//         options: ["Yes", "Partially", "No", "Not sure"],
//       },
//       {
//         id: "operational_resources",
//         title: "Did you have access to the necessary equipment, technology, facilities, or other operational resources?",
//         type: "radio",
//         options: ["Yes", "Partially", "No", "Not sure"],
//       },
//       {
//         id: "activity_timelines",
//         title: "Did you establish timelines for completing important startup activities?",
//         type: "radio",
//         options: ["Yes", "Partially", "No", "Not sure"],
//       },
//       {
//         id: "deadline_resources",
//         title: "Were your deadlines based on the actual time, people, and resources required?",
//         type: "radio",
//         options: ["Yes", "Partially", "No", "Not sure"],
//       },
//       {
//         id: "risk_planning",
//         title: "Did you consider possible delays, technical difficulties, or other risks when planning deadlines?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "milestone_achievable",
//         title: "Were your planned milestones achievable with the resources available at that time?",
//         type: "radio",
//         options: ["Yes", "Partially", "No", "Not sure"],
//       },
//       {
//         id: "measurable_targets",
//         title: "Did your startup define measurable targets during its first year?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "performance_monitoring",
//         title: "Did you regularly monitor any business performance indicators?",
//         type: "radio",
//         options: ["Yes", "No", "Not sure"],
//       },
//       {
//         id: "monitored_indicators",
//         title: "Which indicators did you monitor?",
//         description: "You can select more than one.",
//         type: "checkbox",
//         options: [
//           "Customer acquisition",
//           "Revenue or sales",
//           "Customer retention",
//           "Product usage",
//           "Customer satisfaction",
//           "Operational performance",
//           "Other",
//           "None",
//         ],
//       },
//     ],
//   },
// ];

// const sectionIcons = [Users, Target, Rocket];

// export default function AssessmentPage() {
//   const [step, setStep] = useState(0);
//   const [startupName, setStartupName] = useState("");
//   const [foundingDate, setFoundingDate] = useState("");
//   const [answers, setAnswers] = useState<Record<string, Answer>>({});
//   const [error, setError] = useState("");

//   const totalSteps = sections.length + 2;
//   const progress = ((step + 1) / totalSteps) * 100;

//   function updateAnswer(id: string, value: Answer) {
//     setAnswers((previous) => ({
//       ...previous,
//       [id]: value,
//     }));
//     setError("");
//   }

//   function isVisible(question: Question) {
//     if (!question.showWhen) return true;

//     return (
//       answers[question.showWhen.questionId] ===
//       question.showWhen.value
//     );
//   }

//   function validateSection() {
//     if (step === 0) {
//       if (!startupName.trim() || !foundingDate) {
//         setError("Please enter your startup name and founding date.");
//         return false;
//       }
//       return true;
//     }

//     if (step >= 1 && step <= 3) {
//       const currentSection = sections[step - 1];

//       for (const question of currentSection.questions) {
//         if (!isVisible(question)) continue;

//         const value = answers[question.id];

//         if (
//           value === undefined ||
//           value === "" ||
//           (Array.isArray(value) && value.length === 0)
//         ) {
//           setError("Please answer all questions in this section before continuing.");
//           return false;
//         }

//         if (
//           question.type === "number" &&
//           (Number(value) < 1 || !Number.isInteger(Number(value)))
//         ) {
//           setError("Please enter a valid founder count (at least 1).");
//           return false;
//         }
//       }
//     }

//     return true;
//   }

//   function handleNext() {
//     if (!validateSection()) return;
//     setError("");
//     setStep((current) => Math.min(current + 1, totalSteps - 1));
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }

//   function handleBack() {
//     setError("");
//     setStep((current) => Math.max(current - 1, 0));
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }

//   function saveAssessment() {
//     const draft = {
//       assessmentId: `draft-${Date.now()}`,
//       questionnaireVersion: "1.0",
//       startup: {
//         startupName,
//         foundingDate,
//       },
//       answers,
//       status: "draft",
//       updatedAt: new Date().toISOString(),
//     };

//     localStorage.setItem(
//       "startuppilot-assessment-draft",
//       JSON.stringify(draft)
//     );

//     alert("Your assessment answers have been saved.");
//   }

//   function renderQuestion(question: Question, index: number) {
//     if (!isVisible(question)) return null;

//     const value = answers[question.id];

//     return (
//       <div
//         key={question.id}
//         className="rounded-2xl border border-white/10 bg-[#0F2340]/80 p-5 transition hover:border-blue-400/30 sm:p-6"
//       >
//         <div className="mb-4 flex gap-3">
//           <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-xs font-bold text-blue-300">
//             {index + 1}
//           </span>

//           <div>
//             <h3 className="text-sm font-semibold leading-6 text-white sm:text-base">
//               {question.title}
//               <span className="ml-1 text-blue-400">*</span>
//             </h3>

//             {question.description && (
//               <p className="mt-1 text-xs leading-5 text-slate-400">
//                 {question.description}
//               </p>
//             )}
//           </div>
//         </div>

//         {question.type === "number" && (
//           <input
//             type="number"
//             min="1"
//             step="1"
//             value={value ?? ""}
//             onChange={(event) =>
//               updateAnswer(question.id, event.target.value)
//             }
//             placeholder="Enter number of founders"
//             className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
//           />
//         )}

//         {question.type === "radio" && (
//           <div className="grid gap-3">
//             {question.options?.map((option) => (
//               <label
//                 key={option}
//                 className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
//                   value === option
//                     ? "border-blue-400 bg-blue-500/10 text-white"
//                     : "border-white/10 bg-slate-950/30 text-slate-300 hover:border-blue-400/40"
//                 }`}
//               >
//                 <input
//                   type="radio"
//                   name={question.id}
//                   value={option}
//                   checked={value === option}
//                   onChange={() => updateAnswer(question.id, option)}
//                   className="h-4 w-4 accent-blue-500"
//                 />
//                 <span>{option}</span>
//                 {value === option && (
//                   <Check className="ml-auto h-4 w-4 text-blue-400" />
//                 )}
//               </label>
//             ))}
//           </div>
//         )}

//         {question.type === "checkbox" && (
//           <div className="grid gap-3 sm:grid-cols-2">
//             {question.options?.map((option) => {
//               const selected = Array.isArray(value)
//                 ? value.includes(option)
//                 : false;

//               return (
//                 <label
//                   key={option}
//                   className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
//                     selected
//                       ? "border-blue-400 bg-blue-500/10 text-white"
//                       : "border-white/10 bg-slate-950/30 text-slate-300 hover:border-blue-400/40"
//                   }`}
//                 >
//                   <input
//                     type="checkbox"
//                     checked={selected}
//                     onChange={() => {
//                       const current = Array.isArray(value) ? value : [];
//                       let next = selected
//                         ? current.filter((item) => item !== option)
//                         : [...current, option];

//                       if (option === "None" && !selected) {
//                         next = ["None"];
//                       } else if (option !== "None") {
//                         next = next.filter((item) => item !== "None");
//                       }

//                       updateAnswer(question.id, next);
//                     }}
//                     className="h-4 w-4 accent-blue-500"
//                   />
//                   {option}
//                 </label>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     );
//   }

//   const currentSection = sections[step - 1];

//   return (
//     <main className="min-h-screen bg-slate-950 text-white">

//       {/* Background effects */}
//       <div className="pointer-events-none fixed -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
//       <div className="pointer-events-none fixed -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

//       {/* Header */}
//       <header className="relative border-b border-white/10 bg-[#0B1930]/80">
//         <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
//           <Link href="/" className="text-xl font-bold tracking-tight">
//             Startup<span className="text-blue-400">Pilot</span>
//           </Link>

//           <Link
//             href="/dashboard"
//             className="text-xs font-medium text-slate-400 transition hover:text-white"
//           >
//             Exit assessment
//           </Link>
//         </div>
//       </header>

//       <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">

//         {/* Page heading */}
//         <div className="mb-8">
//           <p className="text-xs font-bold tracking-[0.2em] text-blue-400">
//             STARTUP ASSESSMENT
//           </p>

//           <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
//             Understand your startup better.
//           </h1>

//           <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
//             Answer questions about your startup's first 12 months.
//             Your responses will help us understand your team's
//             foundation, market knowledge and execution readiness.
//           </p>
//         </div>

//         {/* Progress */}
//         <div className="mb-8 rounded-2xl border border-white/10 bg-[#0F2340]/70 p-5">
//           <div className="mb-3 flex items-center justify-between">
//             <span className="text-xs font-semibold text-slate-300">
//               Overall progress
//             </span>
//             <span className="text-xs font-bold text-blue-300">
//               {Math.round(progress)}%
//             </span>
//           </div>

//           <div className="h-2 overflow-hidden rounded-full bg-slate-800">
//             <div
//               className="h-full rounded-full bg-blue-500 transition-all duration-500"
//               style={{ width: `${progress}%` }}
//             />
//           </div>

//           <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-4">
//             {sections.map((section, index) => {
//               const Icon = sectionIcons[index];
//               const active = step === index + 1;
//               const completed = step > index + 1;

//               return (
//                 <div
//                   key={section.id}
//                   className={`flex items-center gap-2 text-xs ${
//                     active
//                       ? "font-semibold text-blue-300"
//                       : completed
//                       ? "text-emerald-400"
//                       : "text-slate-500"
//                   }`}
//                 >
//                   <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5">
//                     {completed ? (
//                       <CheckCircle2 size={16} />
//                     ) : (
//                       <Icon size={16} />
//                     )}
//                   </span>
//                   <span className="hidden sm:block">
//                     {section.title}
//                   </span>
//                   <span className="sm:hidden">
//                     Section {index + 1}
//                   </span>
//                 </div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Startup details */}
//         {step === 0 && (
//           <div className="mx-auto max-w-3xl">
//             <div className="mb-6">
//               <span className="text-xs font-bold tracking-widest text-blue-400">
//                 GETTING STARTED
//               </span>
//               <h2 className="mt-2 text-2xl font-bold">
//                 First, tell us about your startup.
//               </h2>
//               <p className="mt-2 text-sm text-slate-400">
//                 We need a few basic details before starting your assessment.
//               </p>
//             </div>

//             <div className="space-y-5 rounded-2xl border border-white/10 bg-[#0F2340]/80 p-6 sm:p-8">
//               <label className="block text-sm font-medium text-slate-200">
//                 Startup name
//                 <input
//                   type="text"
//                   value={startupName}
//                   onChange={(event) => setStartupName(event.target.value)}
//                   placeholder="e.g. InnovateX"
//                   className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
//                 />
//               </label>

//               <label className="block text-sm font-medium text-slate-200">
//                 Founding date
//                 <input
//                   type="date"
//                   value={foundingDate}
//                   onChange={(event) => setFoundingDate(event.target.value)}
//                   className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
//                 />
//               </label>

//               <div className="flex gap-3 rounded-xl border border-blue-400/20 bg-blue-500/5 p-4">
//                 <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
//                 <p className="text-xs leading-6 text-blue-100/70">
//                   Please answer the following questions based on the
//                   startup's first 12 months after it was founded.
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Questionnaire sections */}
//         {step >= 1 && step <= 3 && currentSection && (
//           <div>
//             <div className="mb-7">
//               <p className="text-xs font-bold tracking-widest text-blue-400">
//                 SECTION {step} OF 3
//               </p>
//               <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
//                 {currentSection.title}
//               </h2>
//               <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
//                 {currentSection.subtitle}
//               </p>
//             </div>

//             <div className="grid gap-5">
//               {currentSection.questions.map((question, index) =>
//                 renderQuestion(question, index)
//               )}
//             </div>
//           </div>
//         )}

//         {/* Review */}
//         {step === 4 && (
//           <div>
//             <div className="mb-7">
//               <p className="text-xs font-bold tracking-widest text-blue-400">
//                 FINAL STEP
//               </p>
//               <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
//                 Review your answers
//               </h2>
//               <p className="mt-2 text-sm text-slate-400">
//                 Check your responses before saving your assessment draft.
//               </p>
//             </div>

//             <div className="mb-5 rounded-2xl border border-white/10 bg-[#0F2340]/80 p-5">
//               <h3 className="mb-3 font-semibold">Startup information</h3>
//               <p className="text-sm text-slate-300">
//                 Startup: {startupName}
//               </p>
//               <p className="mt-1 text-sm text-slate-400">
//                 Founded: {foundingDate}
//               </p>
//             </div>

//             {sections.map((section, index) => (
//               <div
//                 key={section.id}
//                 className="mb-5 rounded-2xl border border-white/10 bg-[#0F2340]/80 p-5"
//               >
//                 <div className="mb-4 flex items-center justify-between gap-3">
//                   <h3 className="font-semibold">{section.title}</h3>
//                   <button
//                     onClick={() => setStep(index + 1)}
//                     className="text-xs font-semibold text-blue-400 hover:text-blue-300"
//                   >
//                     Edit answers
//                   </button>
//                 </div>

//                 <div className="space-y-4">
//                   {section.questions.map((question) => {
//                     if (!isVisible(question)) return null;

//                     const answer = answers[question.id];

//                     return (
//                       <div
//                         key={question.id}
//                         className="border-t border-white/10 pt-3"
//                       >
//                         <p className="text-xs leading-5 text-slate-400">
//                           {question.title}
//                         </p>
//                         <p className="mt-1 text-sm font-medium text-white">
//                           {Array.isArray(answer)
//                             ? answer.join(", ")
//                             : answer}
//                         </p>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Error */}
//         {error && (
//           <p
//             role="alert"
//             className="mt-5 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-sm text-red-300"
//           >
//             {error}
//           </p>
//         )}

//         {/* Navigation */}
//         <div className="mt-8 flex flex-col-reverse justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
//           <button
//             onClick={handleBack}
//             disabled={step === 0}
//             className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
//           >
//             <ArrowLeft size={16} />
//             Previous
//           </button>

//           {step < 4 ? (
//             <button
//               onClick={handleNext}
//               className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-500"
//             >
//               {step === 3 ? "Review answers" : "Continue"}
//               <ArrowRight size={16} />
//             </button>
//           ) : (
//             <button
//               onClick={saveAssessment}
//               className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-500"
//             >
//               <ClipboardCheck size={17} />
//               Save assessment draft
//             </button>
//           )}
//         </div>

//         <p className="mt-6 text-center text-xs text-slate-500">
//           Your answers are collected for assessment purposes. No startup
//           outcome is guaranteed by this questionnaire.
//         </p>
//       </div>
//     </main>
//   );
// }


"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Users,
  Target,
  Rocket,
  ClipboardCheck,
  Info,
} from "lucide-react";

type Answer = string | number | string[];

type Question = {
  id: string;
  title: string;
  description?: string;
  type: "radio" | "number" | "checkbox";
  options?: string[];
  required?: boolean;
  showWhen?: {
    questionId: string;
    value: string;
  };
};

type Section = {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Users;
  questions: Question[];
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

const sections: Section[] = [
  {
    id: "team",
    title: "Founding Team & Leadership",
    subtitle:
      "Tell us about the people, responsibilities and decision-making in your founding team.",
    icon: Users,
    questions: [
      {
        id: "previous_startup",
        title:
          "Before starting this business, had any of the founders previously started or co-founded another startup?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "previous_outcome",
        title: "What happened to those previous startups?",
        type: "radio",
        options: [
          "At least one achieved a successful exit.",
          "All previous startups failed or closed.",
          "Some achieved successful exits while others failed.",
          "Their outcomes are not known.",
        ],
        showWhen: {
          questionId: "previous_startup",
          value: "Yes",
        },
      },
      {
        id: "previous_management",
        title:
          "Did any founder have experience managing or operating a previous startup?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "technical_knowledge",
        title:
          "Did any founder have technical knowledge relevant to building or developing the startup's product or service?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "technical_involvement",
        title:
          "Was any founder personally involved in technical development, engineering, software development, or managing the technical product?",
        type: "radio",
        options: ["Yes", "No", "Not applicable"],
      },
      {
        id: "founder_count",
        title:
          "How many people were officially involved as startup founders when the business began?",
        description: "Count founders only, not employees.",
        type: "number",
      },
      {
        id: "responsibilities",
        title: "Did each founder have clearly assigned responsibilities?",
        type: "radio",
        options: [
          "Yes, everyone had clearly defined responsibilities.",
          "Some responsibilities were defined.",
          "No, responsibilities were mostly unclear.",
        ],
      },
      {
        id: "activity_ownership",
        title:
          "Did founders know who was responsible for important business activities?",
        type: "radio",
        options: [
          "Yes, responsibilities were clear.",
          "Some activities had clear ownership.",
          "No, responsibilities were not clearly assigned.",
        ],
      },
      {
        id: "responsibilities_agreed",
        title:
          "Were founders' responsibilities documented or formally agreed upon?",
        type: "radio",
        options: ["Yes", "Partially", "No"],
      },
      {
        id: "decision_process",
        title:
          "Did your startup have a clear process for making important business decisions?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "decision_authority",
        title:
          "Was it clear who had the authority to approve important decisions?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "decision_disagreements",
        title:
          "Were disagreements about major decisions handled through an agreed process?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
    ],
  },

  {
    id: "market",
    title: "Market Understanding",
    subtitle:
      "Help us understand how you identified your customers, their problems and the market.",
    icon: Target,
    questions: [
      {
        id: "problem_identification",
        title:
          "How did you initially identify the problem your startup was trying to solve?",
        type: "radio",
        options: [
          "We believed the problem existed but had not checked it with customers.",
          "We discussed it with potential customers.",
          "We had people willing to try an early solution.",
          "We tested an actual prototype with users.",
        ],
      },
      {
        id: "customer_communication",
        title:
          "Did you directly communicate with potential customers to understand their problems?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "prototype_test",
        title:
          "Did potential customers actually try or test your early product or service?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "competitor_research",
        title:
          "Before launching, did you research other businesses offering similar products or services?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "competitor_identification",
        title:
          "Could you identify specific competitors or alternative solutions?",
        type: "radio",
        options: [
          "Yes, we identified specific competitors.",
          "We knew similar solutions existed but could not identify them clearly.",
          "We believed there were no competitors.",
        ],
      },
      {
        id: "competitor_comparison",
        title:
          "Did you compare your offering with existing alternatives?",
        type: "radio",
        options: ["Yes", "Partially", "No", "Not sure"],
      },
      {
        id: "customer_group",
        title:
          "Had you identified the type of customer your startup wanted to serve?",
        type: "radio",
        options: ["Yes", "Partially", "No", "Not sure"],
      },
      {
        id: "customer_characteristics",
        title:
          "Could you describe your target customers by characteristics such as age group, profession, industry, needs, or location?",
        type: "radio",
        options: ["Yes, clearly.", "To some extent.", "No.", "Not sure."],
      },
      {
        id: "customer_needs",
        title:
          "Did you understand the main problems or needs of your target customers?",
        type: "radio",
        options: ["Yes, clearly.", "Partially.", "No.", "Not sure."],
      },
      {
        id: "problem_solution",
        title:
          "Could you clearly explain what problem your product or service solves?",
        type: "radio",
        options: ["Yes", "Partially", "No", "Not sure"],
      },
      {
        id: "product_difference",
        title:
          "What made your product or service different from existing alternatives?",
        type: "radio",
        options: [
          "Nothing specific; it offered a generally similar solution.",
          "It offered some identifiable advantages.",
          "It offered a highly distinctive solution or approach.",
        ],
      },
      {
        id: "customer_choice",
        title:
          "Could you explain why customers should choose your solution instead of competitors?",
        type: "radio",
        options: [
          "No clear reason.",
          "We had one or more identifiable advantages.",
          "We had a clearly distinctive value that was difficult to find elsewhere.",
        ],
      },
    ],
  },

  {
    id: "execution",
    title: "Execution & Resources",
    subtitle:
      "Tell us how you planned your activities and managed the resources available to your startup.",
    icon: Rocket,
    questions: [
      {
        id: "execution_plan",
        title:
          "During the startup's first year, how did you plan to turn your idea into an operating business?",
        type: "radio",
        options: [
          "We mainly had an idea without a concrete plan.",
          "We had a basic plan of activities.",
          "We had a structured plan with specific milestones.",
        ],
      },
      {
        id: "planned_activities",
        title:
          "Did you have specific tasks or activities planned for product development, launching, or customer acquisition?",
        type: "radio",
        options: ["Yes", "Partially", "No", "Not sure"],
      },
      {
        id: "milestones",
        title:
          "Did you define milestones or measurable targets for different stages of execution?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "financial_resources",
        title:
          "Did your startup have enough financial resources to begin its planned activities?",
        type: "radio",
        options: ["Yes", "Partially", "No", "Not sure"],
      },
      {
        id: "people_skills",
        title:
          "Did you have access to the people and skills required to execute your plan?",
        type: "radio",
        options: ["Yes", "Partially", "No", "Not sure"],
      },
      {
        id: "operational_resources",
        title:
          "Did you have access to the necessary equipment, technology, facilities, or other operational resources?",
        type: "radio",
        options: ["Yes", "Partially", "No", "Not sure"],
      },
      {
        id: "activity_timelines",
        title:
          "Did you establish timelines for completing important startup activities?",
        type: "radio",
        options: ["Yes", "Partially", "No", "Not sure"],
      },
      {
        id: "deadline_resources",
        title:
          "Were your deadlines based on the actual time, people, and resources required?",
        type: "radio",
        options: ["Yes", "Partially", "No", "Not sure"],
      },
      {
        id: "risk_planning",
        title:
          "Did you consider possible delays, technical difficulties, or other risks when planning deadlines?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "milestone_achievable",
        title:
          "Were your planned milestones achievable with the resources available at that time?",
        type: "radio",
        options: ["Yes", "Partially", "No", "Not sure"],
      },
      {
        id: "measurable_targets",
        title:
          "Did your startup define measurable targets during its first year?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "performance_monitoring",
        title:
          "Did you regularly monitor any business performance indicators?",
        type: "radio",
        options: ["Yes", "No", "Not sure"],
      },
      {
        id: "monitored_indicators",
        title: "Which indicators did you monitor?",
        description: "You can select more than one.",
        type: "checkbox",
        options: [
          "Customer acquisition",
          "Revenue or sales",
          "Customer retention",
          "Product usage",
          "Customer satisfaction",
          "Operational performance",
          "Other",
          "None",
        ],
      },
    ],
  },
];

/*
  Converts questionnaire answers into the 13 categorical
  features expected by the FastAPI prediction endpoint.

  These are initial mapping rules. They should be checked
  against the original dataset-generation methodology.
*/
function mapAnswersToFeatures(answers: Record<string, Answer>) {
  const get = (id: string): Answer | undefined => answers[id];

  const isYes = (id: string) => get(id) === "Yes";

  // 1. Previous startup experience
  let priorExperience = "none";

  if (get("previous_startup") === "Yes") {
    const outcome = get("previous_outcome");

    if (outcome === "At least one achieved a successful exit.") {
      priorExperience = "successful_exit";
    } else if (
      outcome === "All previous startups failed or closed."
    ) {
      priorExperience = "failed_only";
    } else {
      priorExperience = "mixed";
    }
  }

  // 2. Technical founder present
  const technicalFounder =
    isYes("technical_knowledge") ||
    isYes("technical_involvement")
      ? "yes"
      : "no";

  // 3. Founding team size
  const founderCount = Number(get("founder_count"));

  let teamSize = "small_team";

  if (founderCount === 1) {
    teamSize = "solo";
  } else if (founderCount <= 5) {
    teamSize = "small_team";
  } else if (founderCount <= 10) {
    teamSize = "medium_team";
  } else {
    teamSize = "large_team";
  }

  // 4. Role clarity
  const responsibilitiesScore =
    get("responsibilities") ===
    "Yes, everyone had clearly defined responsibilities."
      ? 2
      : get("responsibilities") ===
          "Some responsibilities were defined."
        ? 1
        : 0;

  const ownershipScore =
    get("activity_ownership") ===
    "Yes, responsibilities were clear."
      ? 2
      : get("activity_ownership") ===
          "Some activities had clear ownership."
        ? 1
        : 0;

  const agreementScore =
    get("responsibilities_agreed") === "Yes"
      ? 2
      : get("responsibilities_agreed") === "Partially"
        ? 1
        : 0;

  const roleScore =
    responsibilitiesScore + ownershipScore + agreementScore;

  const roleClarity =
    roleScore >= 5
      ? "high"
      : roleScore >= 2
        ? "medium"
        : "low";

  // 5. Decision authority
  const decisionAuthority = isYes("decision_authority")
    ? "yes"
    : "no";

  // 6. Problem validation
  let problemValidation = "assumed";

  const problemAnswer = get("problem_identification");

  if (
    problemAnswer ===
      "We tested an actual prototype with users." ||
    isYes("prototype_test")
  ) {
    problemValidation = "prototype_tested";
  } else if (
    problemAnswer ===
    "We had people willing to try an early solution."
  ) {
    problemValidation = "early_adopters";
  } else if (
    problemAnswer === "We discussed it with potential customers." ||
    isYes("customer_communication")
  ) {
    problemValidation = "interviewed_users";
  }

  // 7. Market competition awareness
  const competitorAnswer = get("competitor_identification");

  let competitionAwareness = "vague_awareness";

  if (
    competitorAnswer ===
    "Yes, we identified specific competitors."
  ) {
    competitionAwareness = "clear_known_competitors";
  } else if (
    competitorAnswer ===
    "We believed there were no competitors."
  ) {
    competitionAwareness = "claims_no_competition";
  }

  // 8. Target customer definition
  const customerClarityScore =
    (get("customer_group") === "Yes" ? 1 : 0) +
    (get("customer_characteristics") === "Yes, clearly." ? 1 : 0) +
    (get("customer_needs") === "Yes, clearly." ? 1 : 0);

  const targetCustomerClarity =
    customerClarityScore === 3
      ? "very_clear"
      : customerClarityScore >= 1
        ? "somewhat_clear"
        : "unclear";

  // 9. Value proposition specificity
  const productDifference = get("product_difference");
  const customerChoice = get("customer_choice");
  const problemSolution = get("problem_solution");

  let valueProposition = "generic";

  if (
    productDifference ===
      "It offered a highly distinctive solution or approach." &&
    customerChoice ===
      "We had a clearly distinctive value that was difficult to find elsewhere." &&
    problemSolution === "Yes"
  ) {
    valueProposition = "highly_unique";
  } else if (
    productDifference ===
      "It offered some identifiable advantages." ||
    customerChoice ===
      "We had one or more identifiable advantages." ||
    problemSolution === "Yes"
  ) {
    valueProposition = "differentiated";
  }

  // 10. Execution plan detail
  const executionPlanAnswer = get("execution_plan");

  let executionPlan = "idea_only";

  if (
    executionPlanAnswer ===
    "We had a structured plan with specific milestones."
  ) {
    executionPlan = "milestone_based";
  } else if (
    executionPlanAnswer ===
    "We had a basic plan of activities."
  ) {
    executionPlan = "basic_plan";
  }

  // 11. Resource availability
  const resourceAnswers = [
    get("financial_resources"),
    get("people_skills"),
    get("operational_resources"),
  ];

  const resourceScore = resourceAnswers.reduce<number>(
    (score, value) =>
      score +
      (value === "Yes" ? 1 : value === "Partially" ? 0.5 : 0),
    0
  );

  const resourceAvailability =
    resourceScore >= 2.5
      ? "adequate"
      : resourceScore > 0
        ? "limited"
        : "insufficient";

  // 12. Timeline realism
  const timelineScore =
    (get("activity_timelines") === "Yes" ? 1 : 0) +
    (get("deadline_resources") === "Yes" ? 1 : 0) +
    (get("risk_planning") === "Yes" ? 1 : 0) +
    (get("milestone_achievable") === "Yes" ? 1 : 0);

  const timelineRealism =
    timelineScore >= 3
      ? "realistic"
      : timelineScore >= 2
        ? "moderate"
        : "over_optimistic";

  // 13. Early metrics defined
  const monitoredIndicators = get("monitored_indicators");

  const hasMonitoredIndicators =
    Array.isArray(monitoredIndicators) &&
    monitoredIndicators.length > 0 &&
    !monitoredIndicators.includes("None");

  const earlyMetrics =
    isYes("measurable_targets") &&
    isYes("performance_monitoring") &&
    hasMonitoredIndicators
      ? "yes"
      : "no";

  return {
    founders_prior_startup_experience: priorExperience,
    technical_founder_present: technicalFounder,
    founding_team_size_range: teamSize,
    role_clarity_score: roleClarity,
    decision_authority_defined: decisionAuthority,
    problem_validation_level: problemValidation,
    market_competition_awareness: competitionAwareness,
    target_customer_definition_clarity: targetCustomerClarity,
    value_proposition_specificity: valueProposition,
    execution_plan_detail_level: executionPlan,
    resource_availability_level: resourceAvailability,
    timeline_realism_score: timelineRealism,
    early_metrics_defined: earlyMetrics,
  };
}

export default function AssessmentPage() {
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [startupName, setStartupName] = useState("");
  const [foundingDate, setFoundingDate] = useState("");
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = sections.length + 2;
  const progress = ((step + 1) / totalSteps) * 100;

  function updateAnswer(id: string, value: Answer) {
    setAnswers((previous) => ({
      ...previous,
      [id]: value,
    }));

    setError("");
  }

  function isVisible(question: Question) {
    if (!question.showWhen) return true;

    return (
      answers[question.showWhen.questionId] ===
      question.showWhen.value
    );
  }

  function validateSection() {
    if (step === 0) {
      if (!startupName.trim() || !foundingDate) {
        setError(
          "Please enter your startup name and founding date."
        );
        return false;
      }

      return true;
    }

    if (step >= 1 && step <= 3) {
      const currentSection = sections[step - 1];

      for (const question of currentSection.questions) {
        if (!isVisible(question)) continue;

        const value = answers[question.id];

        if (
          value === undefined ||
          value === "" ||
          (Array.isArray(value) && value.length === 0)
        ) {
          setError(
            "Please answer all questions in this section before continuing."
          );
          return false;
        }

        if (
          question.type === "number" &&
          (Number(value) < 1 ||
            !Number.isInteger(Number(value)))
        ) {
          setError(
            "Please enter a valid founder count (at least 1)."
          );
          return false;
        }
      }
    }

    return true;
  }

  function handleNext() {
    if (!validateSection()) return;

    setError("");

    setStep((current) =>
      Math.min(current + 1, totalSteps - 1)
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleBack() {
    setError("");

    setStep((current) => Math.max(current - 1, 0));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function saveAssessment() {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const features = mapAnswersToFeatures(answers);
      console.log("USER ANSWERS:", answers);
        console.log("MAPPED FEATURES:", features);

      const response = await fetch(
        `${API_BASE}/api/predict`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            features,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        const errorMessage =
          typeof result.detail === "string"
            ? result.detail
            : JSON.stringify(
                result.detail ??
                  "Prediction request failed."
              );

        throw new Error(errorMessage);
      }

      const assessmentId = `assessment-${Date.now()}`;

      const assessmentData = {
        id: assessmentId,
        startupName,
        foundingDate,
        answers,
        features,
        result,
        assessmentDate: new Date().toISOString(),
      };

      localStorage.setItem(
        `startuppilot-result-${assessmentId}`,
        JSON.stringify(assessmentData)
      );

      localStorage.setItem(
        "startuppilot-assessment-draft",
        JSON.stringify({
          ...assessmentData,
          status: "completed",
        })
      );

      router.push(`/results/${assessmentId}`);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to connect to the prediction server. Please try again."
      );

      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function renderQuestion(
    question: Question,
    index: number
  ) {
    if (!isVisible(question)) return null;

    const value = answers[question.id];

    return (
      <div
        key={question.id}
        className="rounded-2xl border border-white/10 bg-[#0F2340]/80 p-5 transition hover:border-blue-400/30 sm:p-6"
      >
        <div className="mb-4 flex gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-xs font-bold text-blue-300">
            {index + 1}
          </span>

          <div>
            <h3 className="text-sm font-semibold leading-6 text-white sm:text-base">
              {question.title}
              <span className="ml-1 text-blue-400">*</span>
            </h3>

            {question.description && (
              <p className="mt-1 text-xs leading-5 text-slate-400">
                {question.description}
              </p>
            )}
          </div>
        </div>

        {question.type === "number" && (
          <input
            type="number"
            min="1"
            step="1"
            value={value ?? ""}
            onChange={(event) =>
              updateAnswer(
                question.id,
                event.target.value
              )
            }
            placeholder="Enter number of founders"
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
          />
        )}

        {question.type === "radio" && (
          <div className="grid gap-3">
            {question.options?.map((option) => (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
                  value === option
                    ? "border-blue-400 bg-blue-500/10 text-white"
                    : "border-white/10 bg-slate-950/30 text-slate-300 hover:border-blue-400/40"
                }`}
              >
                <input
                  type="radio"
                  name={question.id}
                  value={option}
                  checked={value === option}
                  onChange={() =>
                    updateAnswer(question.id, option)
                  }
                  className="h-4 w-4 accent-blue-500"
                />

                <span>{option}</span>

                {value === option && (
                  <Check className="ml-auto h-4 w-4 text-blue-400" />
                )}
              </label>
            ))}
          </div>
        )}

        {question.type === "checkbox" && (
          <div className="grid gap-3 sm:grid-cols-2">
            {question.options?.map((option) => {
              const selected = Array.isArray(value)
                ? value.includes(option)
                : false;

              return (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
                    selected
                      ? "border-blue-400 bg-blue-500/10 text-white"
                      : "border-white/10 bg-slate-950/30 text-slate-300 hover:border-blue-400/40"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => {
                      const current = Array.isArray(value)
                        ? value
                        : [];

                      let next = selected
                        ? current.filter(
                            (item) => item !== option
                          )
                        : [...current, option];

                      if (option === "None" && !selected) {
                        next = ["None"];
                      } else if (option !== "None") {
                        next = next.filter(
                          (item) => item !== "None"
                        );
                      }

                      updateAnswer(question.id, next);
                    }}
                    className="h-4 w-4 accent-blue-500"
                  />

                  {option}
                </label>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const currentSection = sections[step - 1];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="pointer-events-none fixed -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      {/* Header */}
      <header className="relative border-b border-white/10 bg-[#0B1930]/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight"
          >
            Startup<span className="text-blue-400">Pilot</span>
          </Link>

          <Link
            href="/dashboard"
            className="text-xs font-medium text-slate-400 transition hover:text-white"
          >
            Exit assessment
          </Link>
        </div>
      </header>

      <div className="relative mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        {/* Page heading */}
        <div className="mb-8">
          <p className="text-xs font-bold tracking-[0.2em] text-blue-400">
            STARTUP ASSESSMENT
          </p>

          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Understand your startup better.
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            Answer questions about your startup's first 12
            months. Your responses will help us understand
            your team's foundation, market knowledge and
            execution readiness.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8 rounded-2xl border border-white/10 bg-[#0F2340]/70 p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">
              Overall progress
            </span>

            <span className="text-xs font-bold text-blue-300">
              {Math.round(progress)}%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-4">
            {sections.map((section, index) => {
              const Icon = section.icon;
              const active = step === index + 1;
              const completed = step > index + 1;

              return (
                <div
                  key={section.id}
                  className={`flex items-center gap-2 text-xs ${
                    active
                      ? "font-semibold text-blue-300"
                      : completed
                        ? "text-emerald-400"
                        : "text-slate-500"
                  }`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5">
                    {completed ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <Icon size={16} />
                    )}
                  </span>

                  <span className="hidden sm:block">
                    {section.title}
                  </span>

                  <span className="sm:hidden">
                    Section {index + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Startup details */}
        {step === 0 && (
          <div className="mx-auto max-w-3xl">
            <div className="mb-6">
              <span className="text-xs font-bold tracking-widest text-blue-400">
                GETTING STARTED
              </span>

              <h2 className="mt-2 text-2xl font-bold">
                First, tell us about your startup.
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                We need a few basic details before starting
                your assessment.
              </p>
            </div>

            <div className="space-y-5 rounded-2xl border border-white/10 bg-[#0F2340]/80 p-6 sm:p-8">
              <label className="block text-sm font-medium text-slate-200">
                Startup name

                <input
                  type="text"
                  value={startupName}
                  onChange={(event) =>
                    setStartupName(event.target.value)
                  }
                  placeholder="e.g. InnovateX"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                />
              </label>

              <label className="block text-sm font-medium text-slate-200">
                Founding date

                <input
                  type="date"
                  value={foundingDate}
                  onChange={(event) =>
                    setFoundingDate(event.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
                />
              </label>

              <div className="flex gap-3 rounded-xl border border-blue-400/20 bg-blue-500/5 p-4">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />

                <p className="text-xs leading-6 text-blue-100/70">
                  Please answer the following questions based
                  on the startup's first 12 months after it
                  was founded.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Questionnaire sections */}
        {step >= 1 && step <= 3 && currentSection && (
          <div>
            <div className="mb-7">
              <p className="text-xs font-bold tracking-widest text-blue-400">
                SECTION {step} OF 3
              </p>

              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                {currentSection.title}
              </h2>

              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                {currentSection.subtitle}
              </p>
            </div>

            <div className="grid gap-5">
              {currentSection.questions.map(
                (question, index) =>
                  renderQuestion(question, index)
              )}
            </div>
          </div>
        )}

        {/* Review */}
        {step === 4 && (
          <div>
            <div className="mb-7">
              <p className="text-xs font-bold tracking-widest text-blue-400">
                FINAL STEP
              </p>

              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                Review your answers
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Check your responses before generating your
                startup prediction.
              </p>
            </div>

            <div className="mb-5 rounded-2xl border border-white/10 bg-[#0F2340]/80 p-5">
              <h3 className="mb-3 font-semibold">
                Startup information
              </h3>

              <p className="text-sm text-slate-300">
                Startup: {startupName}
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Founded: {foundingDate}
              </p>
            </div>

            {sections.map((section, index) => (
              <div
                key={section.id}
                className="mb-5 rounded-2xl border border-white/10 bg-[#0F2340]/80 p-5"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="font-semibold">
                    {section.title}
                  </h3>

                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setStep(index + 1);
                    }}
                    className="text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Edit answers
                  </button>
                </div>

                <div className="space-y-4">
                  {section.questions.map((question) => {
                    if (!isVisible(question)) return null;

                    const answer = answers[question.id];

                    return (
                      <div
                        key={question.id}
                        className="border-t border-white/10 pt-3"
                      >
                        <p className="text-xs leading-5 text-slate-400">
                          {question.title}
                        </p>

                        <p className="mt-1 text-sm font-medium text-white">
                          {Array.isArray(answer)
                            ? answer.join(", ")
                            : answer}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <p
            role="alert"
            className="mt-5 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-sm text-red-300"
          >
            {error}
          </p>
        )}

        {/* Navigation */}
        <div className="mt-8 flex flex-col-reverse justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 0 || isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowLeft size={16} />
            Previous
          </button>

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-500"
            >
              {step === 3 ? "Review answers" : "Continue"}
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              onClick={saveAssessment}
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <ClipboardCheck size={17} />

              {isSubmitting
                ? "Generating prediction..."
                : "Generate Prediction"}
            </button>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Your answers are collected for assessment purposes.
          No startup outcome is guaranteed by this questionnaire.
        </p>
      </div>
    </main>
  );
}