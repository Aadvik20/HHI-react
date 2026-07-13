import {
  BookOpen,
  Newspaper,
  Presentation,
  Upload,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const stats = [
  {
    title: "Journals",
    total: 25,
    icon: BookOpen,
    color: "bg-blue-600",
  },
  {
    title: "Newsletters",
    total: 18,
    icon: Newspaper,
    color: "bg-green-600",
  },
  {
    title: "Presentations",
    total: 12,
    icon: Presentation,
    color: "bg-orange-600",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>

          <p className="text-slate-500 mt-1">
            Manage Journals, Newsletters & Presentations
          </p>

        </div>

        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload Resource
        </Button>

      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        {stats.map((item) => {

          const Icon = item.icon;

          return (
            <Card key={item.title}>

              <CardContent className="flex items-center justify-between p-6">

                <div>

                  <p className="text-slate-500">
                    {item.title}
                  </p>

                  <h2 className="mt-2 text-4xl font-bold">
                    {item.total}
                  </h2>

                </div>

                <div
                  className={`${item.color} rounded-xl p-4 text-white`}
                >
                  <Icon size={32} />
                </div>

              </CardContent>

            </Card>
          );
        })}

      </div>

      <Card>

        <CardContent className="p-6">

          <h3 className="mb-5 text-xl font-semibold">
            Recent Uploads
          </h3>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="p-3 text-left">Title</th>

                  <th className="p-3 text-left">Category</th>

                  <th className="p-3 text-left">Year</th>

                  <th className="p-3 text-left">Date</th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-b">

                  <td className="p-3">
                    Research Journal
                  </td>

                  <td className="p-3">
                    Journal
                  </td>

                  <td className="p-3">
                    2026
                  </td>

                  <td className="p-3">
                    10 Jul 2026
                  </td>

                </tr>

                <tr className="border-b">

                  <td className="p-3">
                    Monthly Newsletter
                  </td>

                  <td className="p-3">
                    Newsletter
                  </td>

                  <td className="p-3">
                    2026
                  </td>

                  <td className="p-3">
                    08 Jul 2026
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </CardContent>

      </Card>

    </div>
  );
}