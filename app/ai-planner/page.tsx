import PlannerForm from "@/components/ai-planner/planner-form";

export default function AIPlannerPage() {
  return (
    <main
      className="
      min-h-screen
      bg-gradient-to-br
      from-cyan-100
      via-blue-100
      to-indigo-100
      px-6
      py-10
      "
    >

      <section className="max-w-5xl mx-auto">


        <div
          className="
          bg-white/40
          backdrop-blur-xl
          border
          border-white/50
          rounded-[32px]
          shadow-2xl
          p-10
          "
        >


          <div className="text-center">


            <span
              className="
              inline-block
              px-5
              py-2
              rounded-full
              bg-white/60
              border
              border-white
              text-slate-700
              text-sm
              "
            >
              AI-Powered Travel Planner
            </span>



            <h1
              className="
              mt-6
              text-5xl
              font-extrabold
              text-slate-900
              "
            >

              Plan Your Journey
              <span className="text-cyan-600">
                {" "}with AI
              </span>

            </h1>



            <p
              className="
              mt-4
              text-lg
              text-slate-600
              max-w-2xl
              mx-auto
              "
            >

              Create personalized travel itineraries,
              discover amazing places and manage your
              perfect trip with Travel Buddy AI.

            </p>


          </div>



          <PlannerForm />


        </div>


      </section>


    </main>
  );
}