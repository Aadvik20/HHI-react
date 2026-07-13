import ResourceForm from "./ResourceForm";

export default function EditResource() {
  const submit = (data: any) => {
    console.log(data);

    // PUT API
  };

  return (
    <ResourceForm
      defaultValues={{
        category: "Journal",
        title: "Research Journal",
        description: "Description",
        year: "2026",
        date: "2026-07-12",
        status: "Published",
      }}
      onSubmit={submit}
    />
  );
}