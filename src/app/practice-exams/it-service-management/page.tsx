import { CategoryPage, categoryMetadata } from "@/components/marketing/CategoryPage";

const id = "it-service-management";
export const metadata = categoryMetadata(id);
export default function Page() {
  return <CategoryPage id={id} />;
}
