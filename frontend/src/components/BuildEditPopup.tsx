import { useEffect, useState } from "react";
import Popup from "./Popup";
import type { Build } from "../models/Build";
import type { EnumOption } from "../models/EnumOption";

interface BuildEditPopupProps {
  onClose: () => void;
  build: Build;
  onBuildModification: () => void;
}

export default function BuildEditPopup(props: BuildEditPopupProps) {
  const [buildStatuses, setBuildStatuses] = useState<EnumOption[]>([]);
  const [selectedBuildStatusValue, setSelectedBuildStatusValue] =
    useState<string>();
  const [noteInput, setNoteInput] = useState<string>(props.build.notes);

  async function updateBuild(
    notes: string,
    buildStatusValue: string,
    id: number,
  ) {
    const response = await fetch(`http://localhost:5023/builds/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        buildStatus: { Value: buildStatusValue },
        Notes: notes,
      }),
    });

    if (response.status == 200) {
      props.onBuildModification();
      props.onClose();
    }
  }
  async function getBuildStatuses() {
    // get the possible statuses of a build
    const response = await fetch("http://localhost:5023/build-statuses");

    if (response.status == 200) {
      const statuses = (await response.json()) as EnumOption[];
      setBuildStatuses(statuses);
    }
  }
  useEffect(() => {
    getBuildStatuses();
  }, []);

  useEffect(() => {
    if (buildStatuses.length > 0 && !selectedBuildStatusValue) {
        // set the selected build status
      setSelectedBuildStatusValue(props.build.buildStatus.value);
    }
  }, [buildStatuses]);

  return (
    <Popup onClose={props.onClose}>
      <div className="flex flex-col w-80 gap-2">
        <p className="text-lg font-bold">{`${props.build.pcName} - Build ID ${props.build.id}`}</p>
        <div className="flex gap-2">
          <p>Status</p>
          <select
            className="border w-full"
            value={selectedBuildStatusValue}
            onChange={(e) => setSelectedBuildStatusValue(e.target.value)}
          >
            {buildStatuses.map((status: EnumOption) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <p>Notes</p>
          <textarea
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            className="border h-20"
          ></textarea>
        </div>

        <button
          className="bg-gray-300 p-1 hover:cursor-pointer"
          onClick={() => {
            if (selectedBuildStatusValue) {
              updateBuild(noteInput, selectedBuildStatusValue, props.build.id);
            }
          }}
        >
          Update
        </button>
      </div>
    </Popup>
  );
}
