"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import logo from "@/assets/logowithnobkg.png";

type Intern = {
  firstName: string;
  middleName?: string;
  lastName: string;
  matricNumber: string;
  contactNumber: string;
  email: string;
  schoolName: string;
  faculty: string;
  department: string;
  interest: string;
};

export default function AdminDashboard() {
  const [interns, setInterns] = useState<Intern[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;

  async function fetchInterns() {
    setLoading(true);
    try {
      const query = new URLSearchParams({ search, page: page.toString(), limit: limit.toString() });
      const res = await fetch(`/api/dashboard?${query}`);
      const data = await res.json();
      setInterns(data.interns);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchInterns();
  }, [search, page]);

  const handleExportCSV = () => {
    const csv = [
      ["Full Name", "Matric Number", "Email", "Contact", "School", "Faculty", "Department", "Interest"],
      ...interns.map(i => [
        `${i.firstName} ${i.middleName ?? ""} ${i.lastName}`,
        i.matricNumber,
        i.email,
        i.contactNumber,
        i.schoolName,
        i.faculty,
        i.department,
        i.interest
      ])
    ].map(e => e.join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `interns_page${page}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="p-6 min-h-screen pt-30 bg-gray-50">
      <Image src={logo} alt="Company Logo" width={150} height={150} className="" />
      <Card className="w-full">
        <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <CardTitle>Intern Applications</CardTitle>
          <div className="flex gap-2">
            <Input
              placeholder="Search interns..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <Button onClick={handleExportCSV}>Export CSV</Button>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center mt-10">Loading interns...</p>
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Full Name</TableHead>
                    <TableHead>Matric Number</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Contact Number</TableHead>
                    <TableHead>School</TableHead>
                    <TableHead>Faculty</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Interest</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {interns.map((intern, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{`${intern.firstName} ${intern.middleName ?? ""} ${intern.lastName}`}</TableCell>
                      <TableCell>{intern.matricNumber}</TableCell>
                      <TableCell>{intern.email}</TableCell>
                      <TableCell>{intern.contactNumber}</TableCell>
                      <TableCell>{intern.schoolName}</TableCell>
                      <TableCell>{intern.faculty}</TableCell>
                      <TableCell>{intern.department}</TableCell>
                      <TableCell>{intern.interest}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <div className="flex justify-center mt-4 gap-2">
                <Button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button>
                <span className="flex items-center">Page {page} of {totalPages}</span>
                <Button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
