import ResourcePage from "@/components/resources/ResourcePage";
import { presentationData } from "@/data/presentations";

export default function PresentationsPage() {
  return (
    <ResourcePage
      title="Presentations"
      data={presentationData}
    />
  );
}