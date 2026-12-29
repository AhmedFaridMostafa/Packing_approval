import { updateProfile } from "@/server/services/user.service";
import { checkApiAuth } from "@/lib/auth-helpers";
import {
  apiSuccess,
  apiUnauthorized,
  handleApiError,
} from "@/lib/api-response";
import { getTranslations } from "next-intl/server";
import { apiProfileSchema, ImageSchema } from "@/lib/validations";
import { updateImage, uploadImage } from "@/server/services/upload.service";

export async function PUT(request: Request) {
  const [t, tApi] = await Promise.all([
    getTranslations("validation"),
    getTranslations("api.errors"),
  ]);
  try {
    const authCheck = await checkApiAuth(request.headers);
    if (!authCheck.authorized || !authCheck.session?.user)
      return apiUnauthorized(tApi);

    const formData = await request.formData();

    const maybeFile = formData.get("image");
    const imageFile =
      maybeFile instanceof File && maybeFile.size > 0
        ? ImageSchema(t).parse(maybeFile)
        : undefined;

    let imageUrl: string | undefined;
    if (imageFile) {
      imageUrl = authCheck.session.user.image
        ? await updateImage(imageFile, `users/${authCheck.session.user.id}`)
        : await uploadImage(imageFile, `users/${authCheck.session.user.id}`);
    }

    const validatedData = apiProfileSchema(t).parse({
      name: formData.get("name") ?? undefined,
      ...(imageUrl ? { image: imageUrl } : {}),
    });

    await updateProfile(request.headers, {
      ...(validatedData.name ? { name: validatedData.name } : {}),
      ...(validatedData.image ? { image: validatedData.image } : {}),
    });

    const user = authCheck.session.user;

    return apiSuccess<ProfileSource>({
      id: user.id,
      name: validatedData.name ?? user.name,
      email: user.email,
      emailVerified: user.emailVerified,
      image: validatedData.image ?? user.image,
      role: user.role,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    });
  } catch (error: unknown) {
    return handleApiError(error, tApi);
  }
}
