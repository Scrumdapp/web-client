import { useTranslation } from "react-i18next";
import TribeGroupListRow from "./TribeGroupListRow";
import { TribeGroup } from "../../js/models/tribe";

const TribeGroupList = ({
  tribeId,
  groups,
  onGroupChanged,
}: {
  tribeId: number;
  groups: TribeGroup[];
  onGroupChanged: () => void;
}) => {
  const { t } = useTranslation();

  const moveUser = () => {
    return true;
  };

  return (
    <>
      <table className="table-fixed w-full">
        <thead>
          <tr className="h-12">
            <th className="w-2/3 sm:w-1/3 p-1 md:p-2 text-left">
              {t("tribes.groups.list.group")}
            </th>
            <th className="w-1/3 sm:w-2/3 p-1 md:p-2 text-left border-l border-l-bg4 border-dotted truncate">
              {t("tribes.groups.list.users")}
            </th>
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => {
            return group ? (
              <TribeGroupListRow
                key={group.id}
                tribeId={tribeId}
                group={group}
                tribeUsers={group.users}
                moveUser={moveUser}
                onGroupChanged={onGroupChanged}
              />
            ) : null;
          })}
        </tbody>
      </table>
    </>
  );
};

export default TribeGroupList;
