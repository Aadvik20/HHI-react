import { useMemo, useState } from "react";
import SearchBar from "./SearchBar";
import YearSidebar from "./YearSidebar";
import { galleryData } from "@/data/ebook";
import { Card } from "@/components/ui/card";
import EbookGrid from "@/components/ebook/EbookGrid";
import { type EbookItem } from "@/types/ebook";
import GalleryPagination from "./Pagination";
import EbookDialog from "./EbookDialog";

export default function GalleryPage() {

    const [selectedItem, setSelectedItem] =
        useState<EbookItem | null>(null);

    const [search, setSearch] = useState("");

    const [selectedYear, setSelectedYear] =
        useState<number | null>(null);

    const [page, setPage] = useState(1);

    const pageSize = 6;

    const filtered = useMemo(() => {

        const data = galleryData.filter((item) => {

            const searchMatch =
                item.title
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const yearMatch =
                selectedYear === null ||
                item.year === selectedYear;

            return searchMatch && yearMatch;
        });


        return data;


    }, [search, selectedYear]);

    const paginatedData = filtered.slice(
        (page - 1) * pageSize,
        page * pageSize
    );

    const totalPages = Math.ceil(
        filtered.length / pageSize
    );


    return (
        <section className="container py-12">
            <div className="grid lg:grid-cols-4 gap-8">

                <YearSidebar
                    selectedYear={selectedYear}
                    onSelect={setSelectedYear}
                />

                <div className="lg:col-span-3">

                    <div className="mb-8 flex flex-col gap-4 md:flex-row md:justify-between">

                        <SearchBar
                            value={search}
                            onChange={setSearch}
                        />

                        {/* <SortDropdown
                            value={sort}
                            onChange={setSort}
                        /> */}

                    </div>

                    <Card className="rounded-3xl p-6">
                        <EbookGrid
                            items={paginatedData}
                            onView={setSelectedItem}
                        />

                        <div className="mt-10">

                            <GalleryPagination

                                page={page}

                                totalPages={totalPages}

                                onPageChange={setPage}

                            />

                        </div>

                    </Card>

                </div>



            </div>
            {false && (
                <EbookDialog
                    item={selectedItem}
                    open={selectedItem !== null}
                    onOpenChange={(open) => {
                        if (!open) {
                            setSelectedItem(null);
                        }
                    }}
                />
            )}

        </section>
    );
}

