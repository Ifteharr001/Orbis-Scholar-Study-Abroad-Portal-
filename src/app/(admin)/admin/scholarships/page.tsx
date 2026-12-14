"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Pencil, 
  Trash2, 
  Search, 
  Plus, 
  Loader2, 
  Award,
  School,
  Banknote
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import Image from "next/image";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { ADMIN_PAGE_SIZE } from "@/lib/admin-pagination";

interface Scholarship {
  _id: string;
  name: string;
  type: string;
  tuitionFee: string;
  monthlyStipend: string;
  
  universityId: string;
  universityName: string;
  universityLogo?: string;
  country: string;
  accommodationFee?: string;
  insuranceFee?: string;
  yearlyStipend?: string;
  dormCover?: string;
}

export default function AdminScholarshipsPage() {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchScholarships = useCallback(async (query: string, pageNumber: number, signal: AbortSignal) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(pageNumber),
        limit: String(ADMIN_PAGE_SIZE),
      });
      if (query.trim()) params.set("query", query.trim());
      const res = await fetch(`/api/admin/scholarships?${params.toString()}`, { signal });
      const result = await res.json();
      if (res.ok && result.success) {
        setScholarships(result.data);
        setTotal(result.pagination.total);
      } else {
        toast.error(result.error || "Failed to load scholarships");
      }
    } catch (error) {
      if (!(error instanceof Error) || error.name !== "AbortError") {
        console.error(error);
        toast.error("Something went wrong");
      }
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => fetchScholarships(search, page, controller.signal), 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [fetchScholarships, page, search]);

  const handleDelete = async (scholarshipId: string, universityId: string) => {
    if (!confirm("Are you sure you want to delete this scholarship?")) return;

    setDeletingId(scholarshipId);
    try {
      const res = await fetch(`/api/admin/scholarships?id=${scholarshipId}&uniId=${universityId}`, {
        method: "DELETE",
      });
      const result = await res.json();

      if (res.ok) {
        toast.success("Scholarship deleted successfully");
        setScholarships((prev) => prev.filter((s) => s._id !== scholarshipId));
        setTotal((prev) => Math.max(0, prev - 1));
        if (scholarships.length === 1 && page > 1) setPage((prev) => prev - 1);
      } else {
        toast.error(result.error || "Failed to delete");
      }
    } catch (error) {
        console.error(error);
      toast.error("Something went wrong");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">All Scholarships</h1>
          <p className="text-muted-foreground text-sm">
            Manage scholarships across all universities ({total})
          </p>
        </div>
        <Link href="/admin/catalog/universities/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Add Scholarship via University
          </Button>
        </Link>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name, university or type..."
          className="pl-9"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      <div className="border rounded-lg bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Scholarship Name</TableHead>
              <TableHead>University</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Coverage Info</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {scholarships.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  No scholarships found.
                </TableCell>
              </TableRow>
            ) : (
              scholarships.map((scholarship) => (
                <TableRow key={scholarship._id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-yellow-600" />
                        {scholarship.name}
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-gray-100 overflow-hidden relative border">
                        {scholarship.universityLogo ? (
                          <Image 
                            src={scholarship.universityLogo} 
                            alt="logo" 
                            fill 
                            className="object-cover"
                          />
                        ) : (
                          <School className="h-4 w-4 m-auto text-gray-400" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-sm">{scholarship.universityName}</div>
                        <div className="text-xs text-muted-foreground">
                           {scholarship.country}
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge variant="secondary">{scholarship.type}</Badge>
                  </TableCell>

                  <TableCell>
                    <div className="text-xs space-y-1">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Banknote className="h-3 w-3" />
                        Tuition Fee: <span className="text-foreground font-medium">{scholarship.tuitionFee || "—"}</span>
                      </div>
                      <div className="text-muted-foreground">
                        Accommodation Fee: <span className="text-foreground font-medium">{scholarship.accommodationFee || "—"}</span>
                      </div>
                      <div className="text-muted-foreground">
                        Insurance Fee: <span className="text-foreground font-medium">{scholarship.insuranceFee || "—"}</span>
                      </div>
                      <div className="text-green-600 font-medium">
                        Stipend Monthly: {scholarship.monthlyStipend || "—"}
                      </div>
                      <div className="text-muted-foreground">
                        Stipend Yearly: <span className="text-foreground font-medium">{scholarship.yearlyStipend || "—"}</span>
                      </div>
                      <div className="text-muted-foreground">
                        Dorm Cover: <span className="text-foreground font-medium">{scholarship.dormCover || "—"}</span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/admin/catalog/universities/${scholarship.universityId}`}>
                        <Button variant="ghost" size="icon">
                          <Pencil className="h-4 w-4 text-blue-500" />
                        </Button>
                      </Link>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(scholarship._id, scholarship.universityId)}
                        disabled={deletingId === scholarship._id}
                      >
                        {deletingId === scholarship._id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4 text-red-500" />
                        )}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <AdminPagination
        page={page}
        pageSize={ADMIN_PAGE_SIZE}
        total={total}
        itemLabel="scholarships"
        onPageChange={setPage}
      />
    </div>
  );
}