import { useNavigate } from "react-router-dom";
import ResourceForm from "./ResourceForm";
import { addResource } from "@/services/resource.service";
import type { ResourceFormValues } from "./schema";

export default function AddResource() {

    const navigate = useNavigate();

    const submit = async (data: ResourceFormValues) => {
        try {

            await addResource(data);

            alert("Resource Added Successfully");

            navigate("/admin/resources");

        } catch (error) {
            console.error(error);
            alert("Failed to add resource");
        }
    };

    return (
        <ResourceForm
            onSubmit={submit}
        />
    );
}