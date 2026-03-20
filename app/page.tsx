"use client";

import { useState } from "react";

interface Job {
  id: number;
  title: string;
  sector: string;
  monthlySalary: number;
  experience: string;
}

const jobsData: Job[] = [
  { id: 1, title: "Director General (CEO)", sector: "Corporativo", monthlySalary: 35000, experience: "15+ años" },
  { id: 2, title: "Gerente de Tecnología (CTO)", sector: "Tecnología", monthlySalary: 28000, experience: "10+ años" },
  { id: 3, title: "Gerente Financiero (CFO)", sector: "Finanzas", monthlySalary: 26000, experience: "10+ años" },
  { id: 4, title: "Gerente de Operaciones Mineras", sector: "Minería", monthlySalary: 25000, experience: "12+ años" },
  { id: 5, title: "Cirujano Especialista", sector: "Salud", monthlySalary: 22000, experience: "10+ años" },
  { id: 6, title: "Arquitecto de Software Senior", sector: "Tecnología", monthlySalary: 18000, experience: "8+ años" },
  { id: 7, title: "Gerente de Marketing", sector: "Marketing", monthlySalary: 17000, experience: "8+ años" },
  { id: 8, title: "Ingeniero Petrolero Senior", sector: "Energía", monthlySalary: 16500, experience: "8+ años" },
  { id: 9, title: "Gerente de Ventas", sector: "Comercial", monthlySalary: 16000, experience: "7+ años" },
  { id: 10, title: "Abogado Corporativo Senior", sector: "Legal", monthlySalary: 15000, experience: "8+ años" },
  { id: 11, title: "Data Scientist Senior", sector: "Tecnología", monthlySalary: 14500, experience: "6+ años" },
  { id: 12, title: "Contador General", sector: "Finanzas", monthlySalary: 13000, experience: "7+ años" },
  { id: 13, title: "Ingeniero Civil Senior", sector: "Construcción", monthlySalary: 12500, experience: "8+ años" },
  { id: 14, title: "Gerente de Recursos Humanos", sector: "RRHH", monthlySalary: 12000, experience: "7+ años" },
  { id: 15, title: "Product Manager Senior", sector: "Tecnología", monthlySalary: 11500, experience: "6+ años" },
];

export default function Home() {
  const [sortBy, setSortBy] = useState<"salary" | "experience">("salary");

  const sortedJobs = [...jobsData].sort((a, b) => {
    if (sortBy === "salary") {
      return b.monthlySalary - a.monthlySalary;
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            💼 Trabajos Mejor Pagados en Lima
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Descubre los puestos con mayor remuneración en el mercado laboral de Lima, Perú
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
            <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Salario Más Alto</div>
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">
              S/ {sortedJobs[0].monthlySalary.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">por mes</div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
            <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Promedio Top 5</div>
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">
              S/ {(sortedJobs.slice(0, 5).reduce((acc, job) => acc + job.monthlySalary, 0) / 5).toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">por mes</div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
            <div className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Puestos</div>
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mt-2">
              {jobsData.length}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">en el ranking</div>
          </div>
        </div>

        {/* Jobs Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    #
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    Puesto de Trabajo
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    Sector
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    Salario Mensual
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    Experiencia
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {sortedJobs.map((job, index) => (
                  <tr 
                    key={job.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-sm font-bold">
                        {index + 1}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        {job.title}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {job.sector}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-bold text-green-600 dark:text-green-400">
                        S/ {job.monthlySalary.toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                      {job.experience}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>* Los salarios son aproximados y pueden variar según la empresa, experiencia y beneficios adicionales.</p>
          <p className="mt-2">Moneda: Soles Peruanos (S/)</p>
        </div>
      </div>
    </div>
  );
}
