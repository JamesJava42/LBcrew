import Link from "next/link";
import { CheckCircle2, MessageSquare, Phone, ArrowRight, Clock, Camera, Layers } from "lucide-react";

export const metadata = {
  title: "Quote Request Received — Long Beach Turnover Crew",
  description: "Your turnover quote request has been received. A coordinator will review your photos and send a firm quote.",
};

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
            <Layers className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-bold text-gray-900">Long Beach Turnover Crew</span>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-lg w-full">

          {/* Success Card */}
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-emerald-500 p-8 text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">Quote Request Received!</h1>
              <p className="text-emerald-100 text-sm">
                Your turnover scope and photos are being reviewed.
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-6">

              {/* NOT a booking notice */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
                <p className="text-sm font-bold text-amber-800 mb-1">
                  Your service is NOT yet booked.
                </p>
                <p className="text-xs text-amber-700 leading-relaxed">
                  A coordinator will review your selections and photos, then send you a firm quote by SMS or email. Your service is not confirmed until you approve the quote and submit the deposit.
                </p>
              </div>

              {/* What happens next */}
              <div>
                <h2 className="text-base font-bold text-gray-900 mb-4">What Happens Next</h2>
                <div className="space-y-4">
                  {[
                    {
                      icon: <Camera className="w-5 h-5 text-blue-600" />,
                      title: "Photo Review",
                      desc: "A coordinator reviews your photos, scope selections, access details, and utility status.",
                    },
                    {
                      icon: <MessageSquare className="w-5 h-5 text-emerald-600" />,
                      title: "Firm Quote by SMS or Email",
                      desc: "You'll receive a detailed firm quote with the exact price, what's included, and a deposit link.",
                    },
                    {
                      icon: <Clock className="w-5 h-5 text-orange-500" />,
                      title: "Approve & Pay Deposit to Lock Schedule",
                      desc: "The service is scheduled only after you approve the quote and pay the 50% deposit.",
                    },
                  ].map((step) => (
                    <div key={step.title} className="flex gap-3">
                      <div className="w-10 h-10 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-center flex-shrink-0">
                        {step.icon}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{step.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Still need to send photos? */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="text-sm font-semibold text-blue-800 mb-2">Haven't sent photos yet?</p>
                <p className="text-xs text-blue-700 mb-3 leading-relaxed">
                  Photos help us build your firm quote faster. Text photos of your kitchen, bathrooms, floors, junk/debris areas, and access path.
                </p>
                <a
                  href="sms:+15628263512?&body=Hi! I just submitted the website planner. Here are my property photos for the quote review."
                  className="flex items-center justify-center gap-2 w-full py-3 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Text Photos Now
                </a>
                <p className="text-xs text-gray-400 text-center mt-2">
                  Or call/text: <strong className="text-gray-600">(562) 826-3512</strong>
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/"
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 border-2 border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all"
                >
                  Back to Home
                </Link>
                <a
                  href="tel:+15628263512"
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  Call Us Directly
                </a>
              </div>

            </div>
          </div>

          {/* Timing note */}
          <p className="text-center text-xs text-gray-400 mt-6 leading-relaxed">
            Most firm quotes are delivered within a few hours of receiving photos. For urgent same-day needs, please call or text us directly at (562) 826-3512.
          </p>

        </div>
      </div>
    </div>
  );
}
