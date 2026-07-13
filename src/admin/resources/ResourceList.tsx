import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    deleteResource,
    getResources,
} from "@/services/resource.service";

import { DataTable } from "./data-table";
import { getColumns } from "./columns";
import type { Resource } from "./types";
import DeleteResourceDialog from "./DeleteResourceDialog";;




export default function ResourceList() {

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("All");

    const [status, setStatus] = useState("All");

    const [, setSelectedItem] =
        useState<Resource | null>(null);

    const [resources, setResources] = useState<Resource[]>([]);
    const [deleteItem, setDeleteItem] = useState<Resource | null>(null);
    const navigate = useNavigate();

    const filtered = resources.filter((item) => {

        const titleMatch =
            item.title
                .toLowerCase()
                .includes(search.toLowerCase());

        const categoryMatch =
            category === "All"
                ? true
                : item.category === category;

        const statusMatch =
            status === "All"
                ? true
                : item.status === status;

        return (
            titleMatch &&
            categoryMatch &&
            statusMatch
        );

    });


    const loadResources = async () => {
        try {
            const res = await getResources();
            setResources(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        loadResources();
    }, []);


    const handleDelete = async () => {
        if (!deleteItem) return;

        try {
            await deleteResource(deleteItem.id);

            await loadResources();

            setDeleteItem(null);

            // toast.success("Deleted Successfully");
        } catch (error) {
            console.error(error);

            // toast.error("Delete Failed");
        }
    };


    return (
        <div className="space-y-6">

            <div className="flex items-center justify-between">

                <h1 className="text-3xl font-bold">
                    Resources
                </h1>

                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Resource
                </Button>

            </div>

            <Input
                placeholder="Search title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-72"
            />

            <Select
                value={category}
                onValueChange={setCategory}
            >

                <SelectTrigger className="w-52">

                    <SelectValue />

                </SelectTrigger>

                <SelectContent>

                    <SelectItem value="All">
                        All Categories
                    </SelectItem>

                    <SelectItem value="Journal">
                        Journal
                    </SelectItem>

                    <SelectItem value="Newsletter">
                        Newsletter
                    </SelectItem>

                    <SelectItem value="Presentation">
                        Presentation
                    </SelectItem>

                </SelectContent>

            </Select>

            <Select
                value={status}
                onValueChange={setStatus}
            >

                <SelectTrigger className="w-40">

                    <SelectValue />

                </SelectTrigger>

                <SelectContent>

                    <SelectItem value="All">

                        All Status

                    </SelectItem>

                    <SelectItem value="Published">

                        Published

                    </SelectItem>

                    <SelectItem value="Draft">

                        Draft

                    </SelectItem>

                </SelectContent>

            </Select>




            <DataTable
                columns={getColumns({
                    onView: setSelectedItem,
                    onDelete: setDeleteItem,
                    navigate,
                })}
                data={filtered}
            />



            <DeleteResourceDialog
                open={deleteItem !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeleteItem(null);
                    }
                }}
                onDelete={handleDelete}
            />
        </div>



    );
}