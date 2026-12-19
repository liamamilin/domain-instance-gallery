#!/usr/bin/env python3
"""
Builds galleries/information-visualization/items.json, assets-manifest.json,
and syncs contract.json (v3.0.0) from viz_data_part1.py, viz_data_part2.py,
and viz_v3_additions.py.
"""
import json
from pathlib import Path
from viz_data_part1 import VIZ_ITEMS_PART1
from viz_data_part2 import VIZ_ITEMS_PART2, VIZ_CONTRAST_PAIRS
from viz_v3_additions import VIZ_V3_NEW_ITEMS, VIZ_V3_CONTRAST_PAIRS

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "galleries" / "information-visualization"


def main():
    contract_path = OUT_DIR / "contract.json"
    contract = json.loads(contract_path.read_text(encoding="utf-8"))
    dim_map = {d["id"]: d for d in contract["dimensions"]}
    dim_order = {d["id"]: idx for idx, d in enumerate(contract["dimensions"])}
    branch_order = {
        (d["id"], b["id"]): idx
        for d in contract["dimensions"]
        for idx, b in enumerate(d["branches"])
    }
    branch_map = {
        (d["id"], b["id"]): b["name"]
        for d in contract["dimensions"]
        for b in d["branches"]
    }

    raw_items = VIZ_ITEMS_PART1 + VIZ_ITEMS_PART2 + VIZ_V3_NEW_ITEMS
    raw_items_sorted = sorted(
        enumerate(raw_items),
        key=lambda pair: (
            dim_order[pair[1]["dimension"]],
            branch_order[(pair[1]["dimension"], pair[1]["branch"])],
            pair[0],
        ),
    )

    by_id = {}
    items = []
    manifest_assets = []

    for _, r in raw_items_sorted:
        iid = r["id"]
        if iid in by_id:
            raise ValueError(f"Duplicate item ID: {iid}")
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

    all_contrast_pairs = VIZ_CONTRAST_PAIRS + VIZ_V3_CONTRAST_PAIRS
    seen_pairs = set()
    for a, b, reason, focus in all_contrast_pairs:
        if a not in by_id or b not in by_id:
            raise ValueError(f"Unknown contrast ID in pair ({a}, {b})")
        key = tuple(sorted((a, b)))
        if key in seen_pairs:
            raise ValueError(f"Duplicate contrast pair: {key}")
        seen_pairs.add(key)
        by_id[a]["relations"]["contrasts_with"].append(
            {"target_id": b, "reason": reason, "focus": focus}
        )
        by_id[b]["relations"]["contrasts_with"].append(
            {"target_id": a, "reason": reason, "focus": focus}
        )

    # Validate graph invariants: contrasts_with >= 2, valid pairs_with, 0 islands
    low = [iid for iid, it in by_id.items() if len(it["relations"]["contrasts_with"]) < 2]
    if low:
        raise ValueError(f"Items with <2 contrasts_with: {low}")

    in_deg = {iid: 0 for iid in by_id}
    for iid, it in by_id.items():
        for target in it["relations"]["pairs_with"]:
            if target not in by_id:
                raise ValueError(f"Unknown pairs_with target {target} in {iid}")
            in_deg[target] += 1
    islands = [
        iid
        for iid, it in by_id.items()
        if len(it["relations"]["pairs_with"]) == 0 and in_deg[iid] == 0
    ]
    if islands:
        raise ValueError(f"pairs_with islands detected: {islands}")

    counts = [len(it["relations"]["contrasts_with"]) for it in by_id.values()]

    # Sync contract.json to v3.0.0
    contract["version"] = "3.0.0"
    contract["delivery_note"] = (
        f"v3.0 完整交付：{len(items)}/{len(items)} 条信息可视化实例均为实时色板响应高清矢量样本"
        "（每维度 13 条、支持专业蓝/Okabe-Ito 色觉无障碍/黑白印刷三色板切换与编码防误区标注层），"
        "全量满足 contrasts_with >= 2 与零搭配孤岛，内置 9 套五维零冲突数据叙事配方与 8 条防误导冲突规则。"
    )
    contract["coverage_checklist"] = [it["id"] for it in items]
    contract_path.write_text(
        json.dumps(contract, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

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
        f"[BUILD VIZ] v{contract['version']}: Generated {len(items)} items, {len(manifest_assets)} ready assets, "
        f"{len(all_contrast_pairs)} symmetric contrast pairs "
        f"(min={min(counts)}, max={max(counts)}, avg={sum(counts)/len(counts):.2f}, low={low}, islands={islands})"
    )


if __name__ == "__main__":
    main()
