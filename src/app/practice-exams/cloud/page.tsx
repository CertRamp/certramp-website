import { CategoryPage, categoryMetadata } from "@/components/marketing/CategoryPage";

const id = "cloud";
export const metadata = categoryMetadata(id);
export default function Page() {
  return <CategoryPage id={id} />;
}
