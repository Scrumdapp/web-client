import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi";
import { useApi } from "../../js/hooks/api/useApi";
import { ModalState } from "../../js/hooks/useModalState";
import ModalActionRow from "../generic/modal/components/ModalActionRow";
import ModalHeadText from "../generic/modal/components/ModalHeadText";
import Modal from "../generic/modal/Modal";
import { useTranslation } from "react-i18next";
import {
  FieldApiErrorMessage,
  hasFieldError,
} from "../generic/FieldApiErrorMessage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFilePdf,
  faFileCsv,
  faDownload,
  IconDefinition,
  faHourglass,
} from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../js/utils/tw";
import { ExportFormat } from "../../js/models/trends";
import { saveBlob } from "../../js/utils/download";
import { useState } from "react";
import { Input } from "../generic/Input";

const exportDateFormatter = new Intl.DateTimeFormat("en", {
  timeZone: "Europe/Amsterdam",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

type ExportOptionProps = {
  icon: IconDefinition;
  iconClassName: string;
  title: string;
  description: string;
  format: ExportFormat;
  loading: boolean;
  disabled: boolean;
  onClick: () => void;
};

const ExportOption = ({
  icon,
  iconClassName,
  title,
  description,
  format,
  loading,
  disabled,
  onClick,
}: ExportOptionProps) => {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      aria-label={t(
        format === "pdf"
          ? "a11y.analytics.export.pdf"
          : "a11y.analytics.export.csv",
      )}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      className={cn(
        "group flex flex-col gap-2 p-4 text-left rounded-lg border bg-bg_s transition-colors disabled:opacity-70",
        loading
          ? "cursor-wait"
          : disabled
            ? "cursor-not-allowed"
            : "cursor-pointer hover:bg-bg1",
      )}
    >
      <div className="flex sm:flex-col gap-2">
        <FontAwesomeIcon
          icon={icon}
          aria-hidden="true"
          className={cn("text-2xl", iconClassName)}
        />
        <span className="font-semibold">{title}</span>
      </div>
      <span className="text-sm text-fg3">{description}</span>
      <span className="mt-auto self-end flex items-center gap-1 text-sm group-enabled:group-hover:underline">
        {loading ? (
          <FontAwesomeIcon
            icon={faHourglass}
            aria-hidden="true"
            className="loading-spinner"
          />
        ) : (
          <FontAwesomeIcon icon={faDownload} aria-hidden="true" />
        )}
        {format.toUpperCase()}
      </span>
    </button>
  );
};

export function ExportAnalyticsModal({
  state,
  groupId,
}: {
  state: ModalState;
  groupId: number;
}) {
  const { t, i18n } = useTranslation();
  const exportCommand = useApi(ScrumdappApi.exportMyTrends());
  const [activeFormat, setActiveFormat] = useState<ExportFormat | null>(null);
  const exportDates = useApi(ScrumdappApi.getExportDates(), {
    fetchOnCreated: [groupId],
  });
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const startingDate = exportDates.data?.starting_date ?? undefined;
  const hasNoData = exportDates.data?.starting_date === null;

  const { year, month, day } = Object.fromEntries(
    exportDateFormatter
      .formatToParts(new Date())
      .map(({ type, value }) => [type, value]),
  );
  const today = `${year}-${month}-${day}`;

  const invalidRange = fromDate !== "" && toDate !== "" && fromDate > toDate;

  const lang = i18n.resolvedLanguage ?? "en";

  const download = (format: ExportFormat) => {
    setActiveFormat(format);
    exportCommand
      .runCommand(
        groupId,
        format,
        lang,
        fromDate || undefined,
        toDate || undefined,
      )
      .then((blob) => {
        const period =
          fromDate || toDate
            ? `${fromDate || "start"}_${toDate || today}`
            : today;
        saveBlob(blob, `scrumdapp-trends-${period}.${format}`);
      })
      .catch(() => {});
  };

  const isLoadingFormat = (format: ExportFormat) =>
    exportCommand.loading && activeFormat === format;

  const fieldErrors = exportCommand.error?.errors ?? null;
  const fromDateApiError = hasFieldError(fieldErrors, "fromDate");
  const toDateApiError = hasFieldError(fieldErrors, "toDate");

  const apiError = exportCommand.error ?? exportDates.error;
  const generalErrorKey =
    apiError && !apiError.errors?.length
      ? apiError.descriptionTranslationKey
      : null;

  const describedBy = (...ids: (string | false | undefined)[]) =>
    ids.filter(Boolean).join(" ") || undefined;

  return (
    <Modal state={state}>
      <ModalHeadText>{t("analytics.export.header")}</ModalHeadText>

      <fieldset>
        <legend className="mb-1">
          {t("analytics.export.period")}{" "}
          <span className="text-fg4 text-sm">
            ({t("generic.optional")}: {t("analytics.export.periodHint")})
          </span>
        </legend>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <Input
              type="date"
              label={t("analytics.export.fromDate")}
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              min={startingDate}
              max={toDate || today}
              invalid={invalidRange || fromDateApiError}
              describedBy={describedBy(
                invalidRange && "export-range-error",
                fromDateApiError && "export-from-error",
              )}
              labelClassName="text-fg2"
              inputClassName="w-full rounded-lg border bg-bg_s p-2 [color-scheme:dark]"
            />
            <FieldApiErrorMessage
              errors={fieldErrors}
              field="fromDate"
              id="export-from-error"
            />
          </div>
          <div className="flex flex-col gap-1">
            <Input
              type="date"
              label={t("analytics.export.toDate")}
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              min={fromDate || startingDate}
              max={today}
              invalid={invalidRange || toDateApiError}
              describedBy={describedBy(
                invalidRange && "export-range-error",
                toDateApiError && "export-to-error",
              )}
              labelClassName="text-fg2"
              inputClassName="w-full rounded-lg border bg-bg_s p-2 [color-scheme:dark]"
            />
            <FieldApiErrorMessage
              errors={fieldErrors}
              field="toDate"
              id="export-to-error"
            />
          </div>

          {invalidRange && (
            <p
              id="export-range-error"
              role="alert"
              className="text-sm text-red sm:col-span-2"
            >
              {t("analytics.export.invalidRange")}
            </p>
          )}
        </div>
      </fieldset>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <p className="sm:col-span-2">{t("analytics.export.options")}</p>
        <ExportOption
          icon={faFilePdf}
          iconClassName="text-red"
          title={t("analytics.export.summary")}
          description={t("analytics.export.summaryDescription")}
          format="pdf"
          loading={isLoadingFormat("pdf")}
          disabled={invalidRange || hasNoData}
          onClick={() => download("pdf")}
        />
        <ExportOption
          icon={faFileCsv}
          iconClassName="text-green"
          title={t("analytics.export.dump")}
          description={t("analytics.export.dumpDescription")}
          format="csv"
          loading={isLoadingFormat("csv")}
          disabled={invalidRange || hasNoData}
          onClick={() => download("csv")}
        />
      </div>

      <p
        aria-live="polite"
        className={cn(
          "mt-2 text-sm min-h-5",
          generalErrorKey ? "text-red" : "text-fg3",
        )}
      >
        {exportCommand.loading && t("analytics.export.downloading")}
        {!exportCommand.loading && generalErrorKey && t(generalErrorKey)}
        {!exportCommand.loading &&
          !generalErrorKey &&
          hasNoData &&
          t("analytics.export.noData")}
      </p>

      <ModalActionRow>
        <button type="button" onClick={state.close} className="btn border">
          {t("actions.close")}
        </button>
      </ModalActionRow>
    </Modal>
  );
}
