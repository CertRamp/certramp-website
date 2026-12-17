import { CategoryPage, categoryMetadata } from "@/components/marketing/CategoryPage";

const id = "networking-it-fundamentals";
export const metadata = categoryMetadata(id);
export default function Page() {
  return <CategoryPage id={id} />;
}
