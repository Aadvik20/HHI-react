import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { convertToBase64 } from "@/utils/file";

import {
    resourceSchema,
    type ResourceFormValues,
} from "./schema";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface Props {
    defaultValues?: ResourceFormValues;
    onSubmit: (data: ResourceFormValues) => void;
}

export default function ResourceForm({
    defaultValues,
    onSubmit,
}: Props) {
    const [pdfName, setPdfName] = useState("");
    const [coverImageName, setCoverImageName] = useState("");

    const {
        register,
        handleSubmit,
        setValue,
        // watch,
    } = useForm<ResourceFormValues>({
        resolver: zodResolver(resourceSchema),
        defaultValues,
    });

    const handlePdfUpload = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const base64 = await convertToBase64(file);

        setValue("pdfFile", base64);
        setValue("pdfName", file.name);

        setPdfName(file.name);
    };

    const handleImageUpload = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const base64 = await convertToBase64(file);

        setValue("coverImage", base64);
        setValue("coverImageName", file.name);
        setCoverImageName("file.name")

        // setImagePreview(base64);
    };

    return (
        <Card>

            <CardContent className="space-y-6 p-6">

                {/* Category */}

                <div>

                    <label className="mb-2 block font-medium">

                        Category

                    </label>

                    <Select
                        onValueChange={(value) =>
                            setValue("category", value)
                        }
                    >
                        <SelectTrigger>

                            <SelectValue placeholder="Select Category" />

                        </SelectTrigger>

                        <SelectContent>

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

                </div>

                {/* Title */}

                <div>

                    <label className="mb-2 block font-medium">

                        Title

                    </label>

                    <Input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleImageUpload}
                    />

                    <Input
                        {...register("title")}
                    />

                </div>

                {/* Description */}

                <div>

                    <label className="mb-2 block font-medium">

                        Description

                    </label>

                    <Textarea
                        rows={5}
                        {...register("description")}
                    />

                </div>

                <div className="grid gap-6 md:grid-cols-2">

                    <div>

                        <label className="mb-2 block font-medium">

                            Year

                        </label>

                        <Input
                            {...register("year")}
                        />

                    </div>

                    <div>

                        <label className="mb-2 block font-medium">

                            Date

                        </label>

                        <Input
                            type="date"
                            {...register("date")}
                        />

                    </div>

                </div>

                {/* Image */}

                <div>

                    <label className="mb-2 block font-medium">

                        Cover Image

                    </label>

                    <Input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                    />

                    {coverImageName && (

                        <p className="mt-2 text-sm text-green-600">

                            {coverImageName}

                        </p>

                    )}

                </div>

                {/* PDF */}

                <div>

                    <label className="mb-2 block font-medium">

                        PDF

                    </label>

                    <Input
                        type="file"
                        accept=".pdf"
                        onChange={handlePdfUpload }
                    />

                    {pdfName && (

                        <p className="mt-2 text-sm text-green-600">

                            {pdfName}

                        </p>

                    )}

                </div>

                {/* Status */}

                <div>

                    <label className="mb-2 block font-medium">

                        Status

                    </label>

                    <Select
                        onValueChange={(value) =>
                            setValue("status", value)
                        }
                    >
                        <SelectTrigger>

                            <SelectValue placeholder="Select Status" />

                        </SelectTrigger>

                        <SelectContent>

                            <SelectItem value="Published">

                                Published

                            </SelectItem>

                            <SelectItem value="Draft">

                                Draft

                            </SelectItem>

                        </SelectContent>

                    </Select>

                </div>

                <Button
                    onClick={handleSubmit(onSubmit)}
                    className="w-full"
                >
                    Save Resource
                </Button>

            </CardContent>

        </Card>
    );
}