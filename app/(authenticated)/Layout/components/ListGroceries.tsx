"use client";

import { useEffect, useState } from "react";
import { Groceries } from "@/lib/types";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ListGroceries = () => {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const [groceries, setGroceries] = useState<Groceries[] | null>(null);

  const today = new Date();
  const [activeMonth, setActiveMonth] = useState(months[today.getMonth()]);
  const [loading,setLoading] = useState<boolean>(false)

  // Fetch completed groceries
  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      const res = await axios.get("/api/getCompletedGrocery");
      const data = res.data;

      if (!data) {
        setGroceries(null);
        return;
      }
      setGroceries(data);
      setLoading(false)
    }
    fetchData();
  }, []);

  // Filter groceries for selected month
  const filtered = groceries?.filter(
    (g) => months[new Date(g.created_At).getMonth()] === activeMonth
  ) ?? [];
  
  return (
    <div className="w-full flex flex-col items-center gap-6 md:px-10 pb-20">
      
      {
        loading === true ? 
        (
      <div className="w-full">
        <div  className="w-full flex flex-wrap justify-center items-center gap-3">
        {
          Array.from({length:12}).map((_,i)=>(
              <div key={i} className="px-4 py-2 rounded-md text-sm font-semibold border bg-primary/20 animate-pulse "></div>
            ))
          }
          </div>
          <div className="mt-10 w-full h-16 bg-primary/20 rounded animate-pulse" />
        <table className="w-full table-auto border-collapse">
            < tbody className="w-full">
            {Array.from({ length: 6 }).map((_, i) => (
              <tr key={i} className="border-b">
                <td className="px-3 py-3">
                  <div className="h-4 w-10 bg-primary/10 rounded animate-pulse" />
                </td>
                <td className="px-3 py-3">
                  <div className="h-4 w-32 bg-primary/10 rounded animate-pulse" />
                </td>
                <td className="px-3 py-3">
                  <div className="h-4 w-24 bg-primary/10 rounded animate-pulse" />
                </td>
                <td className="px-3 py-3">
                  <div className="h-4 w-16 bg-primary/10 rounded animate-pulse" />
                </td>
                <td className="px-3 py-3">
                  <div className="h-4 w-20 bg-primary/10 rounded animate-pulse" />
                </td>
                <td className="px-3 py-3">
                  <div className="h-8 w-20 bg-primary/10 rounded animate-pulse" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
        )
        :
        (
          <div className="w-full flex flex-col gap-10 justify-center items-center">
          {/* Month Selectors */}
          <div className="flex flex-wrap justify-center gap-3">
            {months.map((m) => (
              <button
                key={m}
                onClick={() => setActiveMonth(m)}
                className={`px-4 py-2 rounded-md text-sm font-semibold border
                  ${activeMonth === m
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"}
                `}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="w-full max-w-full rounded-lg shadow-md border p-4 md:px-10">
            <h2 className="w-full text-center pt-5 text-lg font-semibold mb-3">
              All Groceries for {activeMonth}
            </h2>

            <Table className="w-full table-auto border-separate border-spacing-y-2">

              {/* If no groceries */}
              {!groceries || groceries.length === 0 ? (
                <TableBody>
                <TableRow>
                  <TableCell colSpan={5}>
                    <div className="w-full flex justify-center items-center py-20">
                      <h2 className="text-3xl md:text-5xl font-medium text-center text-primary">
                        No groceries available!
                      </h2>
                    </div>
                  </TableCell>
                </TableRow>
                </TableBody>
              ) : (
                <>
                  {/* Table Header */}
                  <TableHeader className="bg-primary/5 rounded-2xl">
                    <TableRow>
                      <TableHead className="hidden md:flex items-center text-right mt-2">ID</TableHead>
                      <TableHead>Bought By</TableHead>
                      <TableHead>Shop Name</TableHead>
                      <TableHead className="hidden md:flex mt-2 items-center text-right">Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>

                  {/* If no data for selected month */}
                  {filtered.length === 0 ? (
                    <TableBody>
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-2xl md:text-6xl text-primary dark:text-white py-10">
                          No groceries were splitted for {activeMonth}.
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  ) : (
                    <TableBody>
                      {filtered.map((item, index) => (
                        <TableRow key={item.id}>
                          <TableCell className="hidden md:flex font-medium py-7 text-right">
                            {index + 1}
                          </TableCell>

                          <TableCell>{item.bought_by?.name}</TableCell>
                          <TableCell>{item.shop_name}</TableCell>

                          <TableCell className="hidden md:flex font-medium py-2">
                            {new Date(item.created_At).toLocaleDateString("en-US", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </TableCell>

                          <TableCell>${item.price}</TableCell>
                          <TableCell className={`${item.status === "COMPLETED" ? "text-green-500 dark:text-green-700": "text-red-500 dark:text-red-700"}`}>{item.status === "COMPLETED" ? "Splitted" : "Not Splitted"}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  )}
                </>
              )}
            </Table>
          </div>
            
      </div>

        )

      }
    </div>
  );
};

export default ListGroceries;
