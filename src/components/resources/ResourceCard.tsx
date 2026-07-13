import { motion } from "framer-motion";
import { CalendarDays, Eye, } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { ResourceItem } from "./types";

// import { type EbookItem } from "@/types/ebook";


interface Props {
    item: ResourceItem;
}

export default function ResourceCard({
    item,
}: Props) {
    return (
        <motion.div
            whileHover={{
                y: -8,
            }}
        >
            <Card className="overflow-hidden rounded-2xl border-0 shadow-md">

                <div className="relative overflow-hidden">
                    <div className="absolute left-3 top-3 flex gap-2">

                        {item.latest && (
                            <Badge className="bg-red-500">
                                New
                            </Badge>
                        )}

                        {item.featured && (
                            <Badge className="bg-emerald-600">
                                Featured
                            </Badge>
                        )}

                    </div>
                    <img
                        src={item.image || "/images/no-image.png"}
                        alt={item.title}
                        className="h-64 w-full object-cover"
                    />
                    {/* 
                    <Badge className="absolute left-3 top-3 rounded-full">

                        {item.type === "pdf" ? (
                            <>
                                <FileText size={14} className="mr-1" />
                                PDF
                            </>
                        ) : (
                            <>
                                <ImageIcon size={14} className="mr-1" />
                                Image
                            </>
                        )}

                    </Badge> */}

                </div>

                <div className="space-y-3 p-5">

                    <h3 className="line-clamp-1 text-lg font-bold">

                        {item.title}

                    </h3>

                    <p className="line-clamp-2 text-sm text-muted-foreground">

                        {item.description}

                    </p>

                    <div className="flex items-center text-sm text-muted-foreground">

                        <CalendarDays className="mr-2 h-4 w-4" />

                        {item.date}

                    </div>

                    <Button
                        disabled={!item.pdf}
                        className="mt-2 w-full rounded-full"
                        onClick={() => item.pdf && window.open(item.pdf, "_blank")}
                    >
                        <Eye className="mr-2 h-4 w-4" />

                        {item.pdf ? "View PDF" : "PDF Not Available"}
                    </Button>

                </div>

            </Card>
        </motion.div>
    );
}