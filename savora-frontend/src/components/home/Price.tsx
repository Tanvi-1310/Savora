import { Link } from "react-router-dom";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "₹999",
    period: "/month",
    features: [
      "Table Reservations",
      "QR Menu",
      "Order Management",
      "Basic Analytics",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "₹2,499",
    period: "/month",
    features: [
      "Everything in Starter",
      "Inventory Management",
      "Kitchen Dashboard",
      "Employee Management",
      "AI Recommendations",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: [
      "Unlimited Branches",
      "Advanced Analytics",
      "Priority Support",
      "Custom Integrations",
      "Dedicated Manager",
    ],
    highlighted: false,
  },
];

function Pricing() {
  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F0] text-[#241811]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.26em] text-[#D99A32] font-semibold">
            For Restaurateurs
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium mt-3 text-[#241811]">
            Simple, Transparent Plans
          </h2>
          <p className="text-[#241811]/70 mt-4 text-base">
            Choose a Savora management plan tailored to the rhythm of your
            restaurant.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-7 mt-14 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 ${
                plan.highlighted
                  ? "bg-[#241811] text-[#F5F0E5] border-[#D99A32]/60 shadow-2xl"
                  : "bg-[#F5F0E5]/80 text-[#241811] border-[#A3937D]/30 hover:border-[#D99A32]/50 shadow-sm hover:shadow-lg"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-2xl font-semibold">
                    {plan.name}
                  </h3>

                  {plan.highlighted && (
                    <span className="px-3.5 py-1 rounded-full bg-[#D99A32] text-[#241811] text-[11px] uppercase tracking-[0.15em] font-semibold">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mt-6 pb-6 border-b border-[#A3937D]/25">
                  <span className="font-serif text-5xl font-semibold">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={`text-sm ml-1 ${
                        plan.highlighted
                          ? "text-[#A3937D]"
                          : "text-[#241811]/65"
                      }`}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>

                <ul className="mt-7 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm"
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          plan.highlighted
                            ? "bg-[#D99A32]/20 text-[#D99A32]"
                            : "bg-[#A5A68C]/20 text-[#241811]"
                        }`}
                      >
                        <Check size={13} />
                      </span>
                      <span
                        className={
                          plan.highlighted
                            ? "text-[#F5F0E5]/90"
                            : "text-[#241811]/85"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/register"
                className={`mt-10 w-full text-center py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-semibold transition-colors ${
                  plan.highlighted
                    ? "bg-[#D99A32] text-[#241811] hover:bg-[#C28624]"
                    : "border border-[#241811]/30 text-[#241811] hover:bg-[#241811] hover:text-[#F5F0E5]"
                }`}
              >
                Choose Plan
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
