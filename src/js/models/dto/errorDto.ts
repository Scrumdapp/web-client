export interface ErrorDto {
  status: number;
  code: string;
  titleTranslationKey: string;
  descriptionTranslationKey: string;
  errors?: Array<{ field: string; translationKey: string }>;
}

export interface ExportErrorDto {
  status: number;
  code: string;
  translationKey: string;
}

export function isErrorDto(value: unknown): value is ErrorDto {
  return (
    typeof value === "object" &&
    value !== null &&
    "status" in value &&
    typeof value.status === "number" &&
    "code" in value &&
    typeof value.code === "string" &&
    "titleTranslationKey" in value &&
    typeof value.titleTranslationKey === "string" &&
    "descriptionTranslationKey" in value &&
    typeof value.descriptionTranslationKey === "string"
  );
}

export function isExportErrorDto(value: unknown): value is ExportErrorDto {
  return (
    typeof value === "object" &&
    value !== null &&
    "status" in value &&
    typeof value.status === "number" &&
    "code" in value &&
    typeof value.code === "string" &&
    "translationKey" in value &&
    typeof value.translationKey === "string"
  );
}
