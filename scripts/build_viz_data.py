#!/usr/bin/env python3
"""
Builds galleries/information-visualization/items.json and assets-manifest.json
from viz_data_part1.py and viz_data_part2.py.
"""
import json
from pathlib import Path
from viz_data_part1 import VIZ_ITEMS_PART1
from viz_data_part2 import VIZ_ITEMS_PART2, VIZ_CONTRAST_PAIRS

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "galleries" / "information-visualization"


def main():
    contract = json.loads((OUT_DIR / "contract.json").read_text(encoding="utf-8"))
    dim_map = {d["id"]: d for d in contract["dimensions"]}
    branch_map = {
        (d["id"], b["id"]): b["name"]
        for d in contract["dimensions"]
        for b in d["branches"]
    }

    raw_items = VIZ_ITEMS_PART1 + VIZ_ITEMS_PART2
    by_id = {}
    items = []
    manifest_assets = []

    for r in raw_items:
        iid = r["id"]
        dim_id = r["dimension"]
        branch_id = r["branch"]
        dim_cfg = dim_map[dim_id]
        asset_ref = f"specimen-{iid}"
        item = {
            "id": iid,
            "name": r["name"],
            "aliases": r["aliases"],
            "entity_type": dim_cfg["entity_type"],
            "dimension": dim_id,
            "branch": branch_id,
            "taxonomy_path": [dim_cfg["name"], branch_map[(dim_id, branch_id)]],
            "summary": r["summary"],
            "distinguishing_features": r["distinguishing_features"],
            "production_use_cases": r["production_use_cases"],
            "facets": r["facets"],
            "asset_ref": asset_ref,
            "ai_invocation": r["ai_invocation"],
            "relations": {
                "contrasts_with": [],
                "pairs_with": r.get("pairs_with", []),
            },
        }
        items.append(item)
        by_id[iid] = item
        manifest_assets.append(
            {
                "asset_ref": asset_ref,
                "item_id": iid,
                "media_type": "svg",
                "status": "ready",
                "renderer": "VIZSpecimens",
                "focus_note": r.get("focus_note", "原生高清矢量可视化样本"),
            }
        )

    for a, b, reason, focus in VIZ_CONTRAST_PAIRS:
        if a not in by_id or b not in by_id:
            raise ValueError(f"Unknown contrast ID in pair ({a}, {b})")
        by_id[a]["relations"]["contrasts_with"].append(
            {"target_id": b, "reason": reason, "focus": focus}
        )
        by_id[b]["relations"]["contrasts_with"].append(
            {"target_id": a, "reason": reason, "focus": focus}
        )

    low = [iid for iid, it in by_id.items() if len(it["relations"]["contrasts_with"]) < 2]
    counts = [len(it["relations"]["contrasts_with"]) for it in by_id.values()]

    items_doc = {
        "gallery_id": "information-visualization",
        "version": contract["version"],
        "total_items": len(items),
        "items": items,
    }
    manifest_doc = {
        "gallery_id": "information-visualization",
        "version": contract["version"],
        "total_assets": len(manifest_assets),
        "ready_count": len(manifest_assets),
        "assets": manifest_assets,
    }

    (OUT_DIR / "items.json").write_text(
        json.dumps(items_doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    (OUT_DIR / "assets-manifest.json").write_text(
        json.dumps(manifest_doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(
        f"[BUILD VIZ] Generated {len(items)} items, {len(manifest_assets)} ready assets, "
        f"{len(VIZ_CONTRAST_PAIRS)} symmetric contrast pairs "
        f"(min={min(counts)}, max={max(counts)}, avg={sum(counts)/len(counts):.2f}, low={low})"
    )


if __name__ == "__main__":
    main()
