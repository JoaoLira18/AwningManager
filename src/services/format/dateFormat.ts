import i18n from "services/translation";

export const formatDate = (date: Date, options?: Intl.DateTimeFormatOptions) => {
  return date.toLocaleDateString(i18n.language, {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...options,
  });
};
