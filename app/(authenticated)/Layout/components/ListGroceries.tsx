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

  // Fetch completed groceries
  useEffect(() => {
    async function fetchData() {
      const res = await axios.get("/api/getCompletedGrocery");
      const data = res.data;

      if (!data) {
        setGroceries(null);
        return;
      }
      setGroceries(data);
    }
    fetchData();
  }, []);

  // Filter groceries for selected month
  const filtered = groceries?.filter(
    (g) => months[new Date(g.created_At).getMonth()] === activeMonth
  ) ?? [];

  return (
    <div className="w-full flex flex-col items-center gap-6 md:px-10 pb-20">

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
          All Groceries for {activeMonth} {(new Date).getFullYear()}
        </h2>

        <Table className="w-full table-auto border-separate border-spacing-y-2">

          {/* If no groceries */}
          {!groceries || groceries.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5}>
                <div className="w-full flex justify-center items-center py-20">
                  <h2 className="text-3xl md:text-5xl font-medium text-center text-primary">
                    No groceries available!
                  </h2>
                </div>
              </TableCell>
            </TableRow>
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
                    <TableCell colSpan={5} className="text-center text-2xl md:text-6xl text-white py-10">
                      No groceries were added for {activeMonth}.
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
                      <TableCell className="text-green-800">{item.status === "COMPLETED" && "Splitted"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              )}
            </>
          )}
        </Table>
      </div>
    </div>
  );
};

export default ListGroceries;
