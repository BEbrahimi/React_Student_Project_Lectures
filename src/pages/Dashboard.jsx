export default function Dashboard() {
  return (
    <div>
      <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">
            Dashboard Overview
          </h1>
          <p className="text-slate-500 mt-2 text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {[
              "Total Students",
              "Total Teachers",
              "Total Courses",
              "Total Revenue"
            ].map((item)=>(
              <div
                key={item}
                className="bg-while p-6 rounded-2xl border border-slate-200 shadow-sm mt-4"
              >
                <p className="text-sm text-slate-500">
                  {item}
                </p>
                <h2 className="text-3xl font-bold text-slate-800">
                  0
                </h2>
                <p className="text-xs text-slate-400 mt-2">
                  Dashboard Statistics
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-8">
            <h2 className="text-lg font-bold text-slate-800">
              Welcome to TechLearn
            </h2>
            <p className="text-sm text-slate-500 mt-3">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Perferendis odit possimus, fuga explicabo impedit nulla consequuntur, provident aut repellat eaque at omnis repudiandae delectus eligendi quisquam id reiciendis porro nihil.
            </p>
          </div>
      </div>
      
    </div>
  )
}
