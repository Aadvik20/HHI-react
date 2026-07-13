import { useEffect, useMemo, useState } from "react";
import { type ResourceItem } from "./types";
import YearSidebar from "./YearSidebar";
import ResourceCard from "./ResourceCard";
import Pagination from "./Pagination";
import { Input } from "@/components/ui/input";


interface Props {
    title: string;
    data: ResourceItem[];
}

const ITEMS_PER_PAGE = 6;

export default function ResourcePage({
    title,
    data,
}: Props) {

    const [selectedYear, setSelectedYear] = useState<number | null>(null);

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const years = useMemo(() => {
        return [...new Set(data.map((x) => x.year))]
            .sort((a, b) => Number(b) - Number(a));
    }, [data]);

    const filtered = useMemo(() => {
        return data.filter((item) => {

            const yearMatch =
                selectedYear === null || item.year === selectedYear;

            const searchMatch =
                item.title.toLowerCase().includes(search.toLowerCase()) ||
                item.description
                    .toLowerCase()
                    .includes(search.toLowerCase());

            return yearMatch && searchMatch;
        });
    }, [data, selectedYear, search]);

    const totalPages = Math.ceil(
        filtered.length / ITEMS_PER_PAGE
    );

    const paginated = filtered.slice(
        (page - 1) * ITEMS_PER_PAGE,
        page * ITEMS_PER_PAGE
    );

    useEffect(() => {
        setPage(1);
    }, [data]);

    return (
        <section className="mx-auto max-w-7xl px-4 py-10">

            <div className="mb-8">

                <h2 className="text-3xl font-bold">
                    {title}
                </h2>

            </div>

            <div className="mt-6">

                <Input
                    placeholder={`Search ${title}`}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="max-w-md"
                />

            </div>

            <div className="grid lg:grid-cols-4 gap-8">

                <YearSidebar
                    years={years}
                    selectedYear={selectedYear}
                    onSelect={(year) => {
                        setSelectedYear(year);
                        setPage(1);
                    }}
                />

                <div className="lg:col-span-3">



                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">

                        {paginated.map((item) => (
                            <ResourceCard
                                key={item.id}
                                item={item}
                            />
                        ))}

                    </div>

                    {filtered.length === 0 && (

                        <div className="py-20 text-center">

                            <h3 className="text-xl font-semibold">
                                No Records Found
                            </h3>

                        </div>

                    )}

                    {totalPages > 1 && (

                        <div className="mt-10">

                            <Pagination
                                page={page}
                                totalPages={totalPages}
                                onChange={setPage}
                            />

                        </div>

                    )}

                </div>

            </div>

        </section>
    );
}