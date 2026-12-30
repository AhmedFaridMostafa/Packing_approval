import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import qs from "query-string";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isCloudinaryUrl(url: string): boolean {
  return url.includes("res.cloudinary.com") || !url.startsWith("https://");
}

export const updateUrlQuery = ({
  params,
  pathname,
  updates,
  remove = [],
}: {
  params: string;
  pathname: string;
  updates?: Record<string, string | null>;
  remove?: string[];
}) => {
  const queryString = qs.parse(params);

  Object.entries(updates ?? {}).forEach(([key, value]) => {
    queryString[key] = value || null;
  });

  remove.forEach((key) => {
    delete queryString[key];
  });

  return qs.stringifyUrl(
    { url: pathname, query: queryString },
    { skipNull: true },
  );
};

export const getInitials = (nameStr: string) => {
  return nameStr
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
};

export const formatDate = (
  dateString: string | Date,
  isRTL: boolean,
): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString(isRTL ? "ar-EG" : "en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
};

export const isBanExpired = (banExpires: string | null): boolean => {
  if (!banExpires) return false;
  return new Date(banExpires).getTime() <= Date.now();
};

export const convertFileToUrl = (file: File) => URL.createObjectURL(file);

export const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;

  const kb = bytes / 1024;

  if (kb < 1024) return `${Math.round(kb)} KB`;

  return `${(kb / 1024).toFixed(1)} MB`;
};

export const truncateFileName = (name: string, maxLength = 20) => {
  if (name.length <= maxLength) return name;
  const extension = name.includes(".") ? name.slice(name.lastIndexOf(".")) : "";
  const baseName = name.slice(0, name.length - extension.length);
  const availableLength = Math.max(1, maxLength - extension.length - 3);
  return `${baseName.slice(0, availableLength)}...${extension}`;
};

export const numberParam = (value: string | null) =>
  value ? Number(value) : undefined;

export const firstSearchParam = (
  value: string | string[] | undefined,
): string | undefined => {
  const first = Array.isArray(value) ? value[0] : value;
  return first ? first : undefined;
};
