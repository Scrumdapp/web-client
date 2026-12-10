import type { ErrorDto, ExportErrorDto } from "../../models/dto/errorDto.ts";

export class RequestException extends Error {}

export class ApiError extends Error {
  status: number;
  code: string;
  titleTranslationKey: string;
  descriptionTranslationKey: string;
  errors?: Array<{ field: string; translationKey: string }>;

  constructor(
    status: number,
    message: string | ErrorDto | ExportErrorDto,
    cause?: Error,
  ) {
    super(typeof message === "string" ? message : message.code);

    if (typeof message === "string") {
      this.code = "UNKNOWN_ERROR";
      this.titleTranslationKey = "errors.generic.unknown.title";
      this.descriptionTranslationKey = "errors.generic.unknown.description";
    } else if ("titleTranslationKey" in message) {
      this.code = message.code;
      this.titleTranslationKey = message.titleTranslationKey;
      this.descriptionTranslationKey = message.descriptionTranslationKey;
      this.errors = message.errors;
    } else {
      this.code = message.code;
      this.titleTranslationKey = "errors.trends.export.failed.title";
      this.descriptionTranslationKey = message.translationKey;
    }
    this.status = status;
    this.name = "ApiError " + status;
    this.cause = cause;
  }
}
