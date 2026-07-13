
import { useEffect, useState } from "react";
import ResourcePage from "@/components/resources/ResourcePage";
import { getResourcesByCategory } from "@/services/resource.service";
import type { ResourceItem  } from "@/components/resources/types";

export default function JournalsPage() {

 const [data, setData] = useState<ResourceItem[]>([]);

  useEffect(() => {
  const loadData = async () => {
    try {
      const res = await getResourcesByCategory("Journal");
      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  loadData();
}, []);

  return (
    <ResourcePage
      title="Journals"
      data={data}
    />
  );
}