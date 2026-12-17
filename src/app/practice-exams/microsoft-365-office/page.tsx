import { CategoryPage, categoryMetadata } from "@/components/marketing/CategoryPage";

const id = "microsoft-365-office";
export const metadata = categoryMetadata(id);
export default function Page() {
  return <CategoryPage id={id} />;
}
