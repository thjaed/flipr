import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { getAssetIcon } from "@/helpers/icons";
import type { Asset } from "@/models/Asset";
import { Fragment } from "react/jsx-runtime";
import { clsx } from "cn";

interface AssetTableProps {
  assets: Asset[];
  onAssetClick: (Asset: Asset) => void;
}

interface RenderAssetProps {
  asset: Asset;
  indent?: boolean;
  onClick: () => void;
}

type BuildGroup = {
  buildId: number;
  pc?: Asset;
  components: Asset[];
};

function renderAsset({ asset, indent, onClick }: RenderAssetProps) {
  const Icon = getAssetIcon(asset.assetTypeValue);

  return (
    <TableRow key={asset.id} className="hover:cursor-pointer" onClick={onClick}>
      <TableCell className="lg:w-70 w-50 whitespace-nowrap">
        <div className={clsx("flex items-center gap-2", indent && "pl-8")}>
          <div className="flex items-center justify-center size-10 p-2 rounded-lg bg-muted">
            <Icon size={18} />
          </div>
          <p
            className={clsx(
              "font-medium",
              asset.assetTypeValue === "PC" && "font-semibold",
            )}
          >
            {asset.name}
          </p>
        </div>
      </TableCell>

      <TableCell>
        <p className="text-muted-foreground">{asset.assetTypeLabel}</p>
      </TableCell>

      <TableCell className="text-right whitespace-nowrap text-muted-foreground">
        {asset.assetTypeValue !== "PC" &&
          (asset.buildSummary ? (
            <p>Assigned to {asset.buildSummary.pcName}</p>
          ) : (
            <p className="text-emerald-500">Unassigned</p>
          ))}
      </TableCell>
    </TableRow>
  );
}

export function AssetTable(props: AssetTableProps) {
  function groupAssets(assets: Asset[]) {
    let grouped: BuildGroup[] = [];
    let unassigned: Asset[] = [];

    for (let asset of assets) {
      if (asset.buildSummary) {
        // if there is a build associated
        const group = grouped.find(
          (g) => g.buildId === asset.buildSummary?.buildId,
        );
        if (group) {
          // add this asset to the group
          // set PC to this asset if it is a PC else add it to components
          asset.assetTypeValue === "PC"
            ? (group.pc = asset)
            : group.components.push(asset);
        } else {
          if (asset.assetTypeValue === "PC") {
            // make a new group with this PC
            grouped.push({
              buildId: asset.buildSummary.buildId,
              pc: asset,
              components: [],
            });
          } else {
            // make a new group with this component and no PC
            grouped.push({
              buildId: asset.buildSummary.buildId,
              components: [asset],
            });
          }
        }
      } else {
        unassigned.push(asset);
      }
    }

    return { grouped, unassigned };
  }

  const { grouped, unassigned } = props.assets
    ? groupAssets(props.assets)
    : { grouped: [], unassigned: [] };

  return (
    <div className="flex flex-col gap-6">
    <Table className="text-sm">
      <TableBody>
        {grouped.map((group) => (
          <Fragment key={group.pc!.id}>
            {renderAsset({
              asset: group.pc!,
              onClick: () => props.onAssetClick(group.pc!),
            })}

            {group.components.map((a) =>
              renderAsset({
                asset: a,
                indent: true,
                onClick: () => props.onAssetClick(a),
              }),
            )}
          </Fragment>
        ))}
    </TableBody>
    </Table>

      <Table className="text-sm">
        <TableBody>
          {unassigned.map((asset) =>
            renderAsset({
              asset,
              onClick: () => props.onAssetClick(asset),
            }),
          )}
        </TableBody>
      </Table>
    </div>
  );
}
