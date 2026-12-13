import { type EnumOption } from "../models/EnumOption";
import { type Build, type BuildCreationDto, type BuildUpdateDto } from "../models/Build";

export async function getBuilds() {
    const response = await fetch("http://localhost:5023/builds");

    if (response.ok) {
        const builds = await response.json() as Build[];
        return builds;
    } else {
        throw new Error(`Failed to get builds (${response.status})`)
    }
}

export async function createBuild(build: BuildCreationDto) {
    // creates a build with a PC and a list of asset IDs (can be empty)
    const response = await fetch("http://localhost:5023/builds", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(build),
    });

    if (!response.ok) {
      throw new Error(`Failed to create build (${response.status})`)
    }
  }

export async function deleteBuild(id: number) {
    const response = await fetch(`http://localhost:5023/builds/${id}`, {
        method: "DELETE",
    })

    if (!response.ok) {
        throw new Error(`Failed to delete asset (${response.status})`)
    }
}

export async function updateBuild(id: number, build: BuildUpdateDto) {
    const response = await fetch(`http://localhost:5023/builds/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(build),
    });

    if (response.ok) {
        const build = await response.json() as Build
        return build;
    } else {
        throw new Error(`Failed to update build (${response.status})`)
    }
}

export async function getBuildStatuses() {
    // get the possible statuses of a build
    const response = await fetch("http://localhost:5023/build-statuses");

    if (response.ok) {
        const statuses = (await response.json()) as EnumOption[];
        return statuses;
    } else {
        throw new Error(`Failed to get build statuses (${response.status})`)
    }
}