import { useTranslation } from "react-i18next";
import { Select, SelectOption } from "../../../generic/Select.tsx";

type Props = {
  names: string[];
  value: string;
  onChange: (name: string) => void;
  disabled: boolean;
};

export default function CheckpointNamesDropdown({
  names,
  value,
  onChange,
  disabled,
}: Props) {
  const { t } = useTranslation();

  return (
    <Select
      label={t("a11y.checkpointModal.name")}
      value={value}
      onChange={onChange}
      disabled={disabled}
      buttonContent={
        <span className={`truncate ${value ? "" : "text-fg4"}`}>
          {value || t("checkpoint.modal.type")}
        </span>
      }
    >
      {names.map((name) => (
        <SelectOption key={name} value={name}>
          {name}
        </SelectOption>
      ))}
    </Select>
  );
}
