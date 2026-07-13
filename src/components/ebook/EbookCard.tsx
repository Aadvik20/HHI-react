import { motion } from "framer-motion";
import { CalendarDays, Eye, } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

import { type EbookItem } from "@/types/ebook";

interface Props {
    item: EbookItem;
    onView: (item: EbookItem) => void;
}

export default function EbookCard({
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
                        src={item.image}
                        className="h-64 w-full object-cover transition duration-500 hover:scale-110"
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
                        className="mt-2 w-full rounded-full py-2"
                        onClick={() => window.open(item.pdfUrl, "_blank")}
                    >
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                    </Button>

                </div>

            </Card>
        </motion.div>
    );
}