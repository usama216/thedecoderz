import { PostForm } from "@/components/admin/post-form";
import { canPublish, requireUser } from "@/lib/auth/session";
import { listCategories } from "@/lib/posts/admin-queries";
import { isUploadConfigured } from "@/lib/storage/s3";

export const metadata = { title: "New post" };

export default async function NewPostPage() {
  const user = await requireUser();
  const categories = await listCategories();

  return (
    <PostForm
      initial={{
        id: "",
        type: "blog",
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        coverImageUrl: "",
        coverImageAlt: "",
        categoryId: "",
        seoTitle: "",
        seoDescription: "",
      }}
      status={null}
      categories={categories}
      canPublish={canPublish(user)}
      uploadEnabled={isUploadConfigured()}
    />
  );
}
