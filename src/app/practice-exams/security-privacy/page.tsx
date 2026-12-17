import { CategoryPage, categoryMetadata } from "@/components/marketing/CategoryPage";

const id = "security-privacy";
export const metadata = categoryMetadata(id);
export default function Page() {
  return <CategoryPage id={id} />;
}
