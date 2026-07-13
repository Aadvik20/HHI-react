import type { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { type Resource } from "./types";

export const getColumns = ({
    onView,
    onDelete,
    navigate,
}: {
    onView: (item: Resource) => void;
    onDelete: (item: Resource) => void;
    navigate: (path: string) => void;
}): ColumnDef<Resource>[] => [
        {
            accessorKey: "title",
            header: "Title",
        },
        {
            accessorKey: "category",
            header: "Category",
        },
        {
            accessorKey: "year",
            header: "Year",
        },
        {
            accessorKey: "date",
            header: "Date",
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => (
                <Badge
                    variant={
                        row.original.status === "Published"
                            ? "default"
                            : "secondary"
                    }
                >
                    {row.original.status}
                </Badge>
            ),
        },
        {
            id: "actions",
            header: "Actions",

            cell: ({ row }) => (
                <div className="flex gap-2">

                    <Button
                        size="icon"
                        variant="outline"
                        onClick={() =>
                            onView(row.original)
                        }
                    >

                        <Eye size={16} />

                    </Button>

                    <Button
                        size="icon"
                        variant="outline"
                        onClick={() =>
                            navigate(`/admin/resources/edit/${row.original.id}`)
                        }
                    >

                        <Pencil size={16} />

                    </Button>

                    <Button
                        size="icon"
                        variant="destructive"
                        onClick={() =>
                            onDelete(row.original)
                        }
                    >

                        <Trash2 size={16} />

                    </Button>

                </div>
            ),
        },
    ];