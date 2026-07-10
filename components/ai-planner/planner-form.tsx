"use client";

import { useState } from "react";


const preferences = [
  "Adventure",
  "Relaxation",
  "Family",
  "Romantic",
  "Nature",
  "Food",
  "Culture",
];


export default function PlannerForm() {


  const [preference, setPreference] = useState("");



  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();


    const formData = {
      preference,
    };


    console.log(formData);
  }



  return (

    <form
      onSubmit={handleSubmit}
      className="
      mt-10
      space-y-6
      "
    >


      {/* Starting Location */}

      <div>

        <label
          className="
          text-slate-700
          font-medium
          "
        >
          Starting Location
        </label>


        <input

          type="text"

          placeholder="Enter your starting location"

          className="
          w-full
          mt-2
          p-4
          rounded-xl
          bg-white/50
          border
          border-white/60
          text-slate-800
          placeholder:text-slate-500
          outline-none
          focus:ring-2
          focus:ring-cyan-400
          "

        />

      </div>




      {/* Destination */}

      <div>

        <label
          className="
          text-slate-700
          font-medium
          "
        >
          Destination
        </label>


        <input

          type="text"

          placeholder="Where do you want to travel?"

          className="
          w-full
          mt-2
          p-4
          rounded-xl
          bg-white/50
          border
          border-white/60
          text-slate-800
          placeholder:text-slate-500
          outline-none
          focus:ring-2
          focus:ring-cyan-400
          "

        />

      </div>





      {/* Date and Days */}


      <div
        className="
        grid
        md:grid-cols-2
        gap-5
        "
      >


        <div>

          <label
            className="
            text-slate-700
            font-medium
            "
          >
            Travel Date
          </label>


          <input

            type="date"

            className="
            w-full
            mt-2
            p-4
            rounded-xl
            bg-white/50
            border
            border-white/60
            text-slate-800
            outline-none
            focus:ring-2
            focus:ring-cyan-400
            "

          />


        </div>





        <div>


          <label
            className="
            text-slate-700
            font-medium
            "
          >
            Number of Days
          </label>


          <input

            type="number"

            placeholder="Example: 5"

            className="
            w-full
            mt-2
            p-4
            rounded-xl
            bg-white/50
            border
            border-white/60
            text-slate-800
            placeholder:text-slate-500
            outline-none
            focus:ring-2
            focus:ring-cyan-400
            "

          />


        </div>


      </div>







      {/* Travellers and Budget */}


      <div
        className="
        grid
        md:grid-cols-2
        gap-5
        "
      >


        <div>


          <label
            className="
            text-slate-700
            font-medium
            "
          >
            Number of Travellers
          </label>


          <input

            type="number"

            placeholder="Example: 2"

            className="
            w-full
            mt-2
            p-4
            rounded-xl
            bg-white/50
            border
            border-white/60
            text-slate-800
            placeholder:text-slate-500
            outline-none
            focus:ring-2
            focus:ring-cyan-400
            "

          />


        </div>





        <div>


          <label
            className="
            text-slate-700
            font-medium
            "
          >
            Budget
          </label>


          <input

            type="text"

            placeholder="Example: ₹25000"

            className="
            w-full
            mt-2
            p-4
            rounded-xl
            bg-white/50
            border
            border-white/60
            text-slate-800
            placeholder:text-slate-500
            outline-none
            focus:ring-2
            focus:ring-cyan-400
            "

          />


        </div>


      </div>







      {/* Travel Preference */}


      <div>


        <label
          className="
          text-slate-700
          font-medium
          "
        >
          Travel Preference
        </label>



        <div
          className="
          flex
          flex-wrap
          gap-3
          mt-3
          "
        >


          {
            preferences.map((item)=>(

              <button

                type="button"

                key={item}

                onClick={()=>setPreference(item)}

                className={`
                
                px-5
                py-2
                rounded-full
                border
                transition-all
                duration-300

                ${
                  preference === item
                  ?
                  "bg-cyan-500 text-white border-cyan-500"
                  :
                  "bg-white/50 text-slate-700 border-white/60 hover:bg-white"
                }

                `}

              >

                {item}

              </button>

            ))
          }


        </div>


      </div>







      {/* Generate Button */}


      <button

        type="submit"

        className="
        w-full
        mt-5
        bg-slate-900
        text-white
        py-4
        rounded-xl
        font-semibold
        shadow-xl
        hover:scale-105
        transition-all
        duration-300
        "

      >

        Generate AI Travel Plan

      </button>



    </form>

  );
}