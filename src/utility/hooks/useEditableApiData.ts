import { Dispatch, SetStateAction, useEffect, useState } from "react";

export function useEditableApiData<T extends Object>(
  data: T,
): [T, Dispatch<SetStateAction<T>>] {
  const stringified = JSON.stringify(data);
  const [state, setState] = useState<T>(() => JSON.parse(stringified));

  useEffect(() => {
    setState(JSON.parse(stringified));
  }, [stringified]);

  return [state, setState];
}
