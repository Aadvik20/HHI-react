import { useEffect, useState } from "react";
import ResourcePage from "@/components/resources/ResourcePage";
import { getResourcesByCategory } from "@/services/resource.service";
import type { ResourceItem  } from "@/components/resources/types";

export default function NewsletterPage() {

 const [data, setData] = useState<ResourceItem[]>([]);

  useEffect(() => {
  const loadData = async () => {
    try {
      const res = await getResourcesByCategory("Newsletter");
      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  loadData();
}, []);

  return (
    <ResourcePage
      title="Newsletter"
      data={data}
    />
  );
}