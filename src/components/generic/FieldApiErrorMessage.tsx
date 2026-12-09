import { memo } from "react";
import { useTranslation } from "react-i18next";
import { ApiError } from "../../js/hooks/api/apiError";

export type FieldError = {
  field: string;
  translationKey: string;
};

export const FieldApiErrorMessage = memo(
  ({
    errors,
    field,
    id,
  }: {
    errors: FieldError[] | null;
    field: string;
    id?: string;
  }) => {
    const { t } = useTranslation();

    return (
      errors?.some((err) => err.field === field) && (
        <p id={id} role="alert" className="text-red text-sm -mt-1 mb-2">
          {t(errors.find((err) => err.field === field)!.translationKey)}
        </p>
      )
    );
  },
);
export const FieldApiErrorMessageList = memo(
  ({ errors }: { errors: FieldError[] | null }) => {
    const { t } = useTranslation();

    return (
      <ul role="alert" className="text-red list-disc list-inside text-sm mb-2">
        {errors?.map((err, idx) => (
          <li key={idx}>{t(err.translationKey)}</li>
        ))}
      </ul>
    );
  },
);

export function hasFieldError(
  errors: FieldError[] | null | undefined,
  field: string,
) {
  return errors?.some((err) => err.field === field) ?? false;
}

export const ApiErrorMessage = memo(({ error }: { error: ApiError | null }) => {
  const { t } = useTranslation();
  if (!error) return null;

  return (
    <div role="alert" className="text-red text-sm mb-4">
      <p className="font-bold">{t(error.titleTranslationKey)}</p>
      <p>{t(error.descriptionTranslationKey)}</p>
    </div>
  );
});
