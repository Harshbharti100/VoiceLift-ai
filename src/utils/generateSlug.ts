import slugify from "slugify";

export function generateSlug(
  businessName: string
) {
  return slugify(businessName, {
    lower: true,
    strict: true,
  });
}