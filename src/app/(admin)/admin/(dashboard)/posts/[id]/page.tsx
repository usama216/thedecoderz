import { notFound } from "next/navigation";
import { z } from "zod";
import { PostForm } from "@/components/admin/post-form";
import { Notice } from "@/components/admin/ui";
import { canEditPost, canPublish, requireUser } from "@/lib/auth/session";
import { getPostForEdit, listCategories } from "@/lib/posts/admin-queries";
import { isUploadConfigured } from "@/lib/storage/s3";

export const metadata = { title: "Edit post" };

export default async function EditPostPage({ params, searchParams }: PageProps<"/admin/posts/[id]">) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  if (!z.uuid().safeParse(id).success) notFound();

  const user = await requireUser();
  const [post, categories] = await Promise.all([getPostForEdit(id), listCategories()]);
  if (!post) notFound();
  if (!canEditPost(user, post)) return <Notice tone="error">You can only edit your own posts.</Notice>;

  return (
    <PostForm
      initial={{
        id: post.id,
        type: post.type,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverImageUrl: post.coverImageUrl ?? "",
        coverImageAlt: post.coverImageAlt ?? "",
        categoryId: post.categoryId ?? "",
        seoTitle: post.seoTitle ?? "",
        seoDescription: post.seoDescription ?? "",
        focusKeyword: post.focusKeyword ?? "",
        keyTakeaways: post.keyTakeaways ?? [],
        faqs: post.faqs ?? [],
        sources: post.sources ?? [],
      }}
      status={post.status}
      categories={categories}
      canPublish={canPublish(user)}
      uploadEnabled={isUploadConfigured()}
      justCreated={query.created === "published" || query.created === "draft" ? query.created : undefined}
    />
  );
}
