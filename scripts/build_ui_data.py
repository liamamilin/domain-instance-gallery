#!/usr/bin/env python3
"""
Builds galleries/ui-and-interaction/items.json and assets-manifest.json
from ui_data_part1.py and ui_data_part2.py.
"""
import json
from pathlib import Path
from ui_data_part1 import UI_ITEMS_PART1
from ui_data_part2 import UI_ITEMS_PART2, UI_CONTRAST_PAIRS
from ui_data_v2_additions import UI_ITEMS_V2_ADDITIONS, UI_CONTRAST_PAIRS_V2
from ui_data_v3_additions import UI_ITEMS_V3_ADDITIONS, UI_CONTRAST_PAIRS_V3, UI_EXTRA_PAIRS_V3
from ui_data_v4_additions import UI_ITEMS_V4_ADDITIONS, UI_CONTRAST_PAIRS_V4, UI_EXTRA_PAIRS_V4
from ui_data_v5_additions import UI_ITEMS_V5_ADDITIONS, UI_CONTRAST_PAIRS_V5, UI_EXTRA_PAIRS_V5
from ui_data_v6_additions import UI_ITEMS_V6_ADDITIONS, UI_CONTRAST_PAIRS_V6, UI_EXTRA_PAIRS_V6

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "galleries" / "ui-and-interaction"


def main():
    contract = json.loads((OUT_DIR / "contract.json").read_text(encoding="utf-8"))
    dim_map = {d["id"]: d for d in contract["dimensions"]}
    branch_map = {
        (d["id"], b["id"]): b["name"]
        for d in contract["dimensions"]
        for b in d["branches"]
    }

    raw_items = UI_ITEMS_PART1 + UI_ITEMS_PART2 + UI_ITEMS_V2_ADDITIONS + UI_ITEMS_V3_ADDITIONS + UI_ITEMS_V4_ADDITIONS + UI_ITEMS_V5_ADDITIONS + UI_ITEMS_V6_ADDITIONS
    all_contrast_pairs = UI_CONTRAST_PAIRS + UI_CONTRAST_PAIRS_V2 + UI_CONTRAST_PAIRS_V3 + UI_CONTRAST_PAIRS_V4 + UI_CONTRAST_PAIRS_V5 + UI_CONTRAST_PAIRS_V6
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
                "pairs_with": list(dict.fromkeys(list(r.get("pairs_with", [])) + UI_EXTRA_PAIRS_V3.get(iid, []) + UI_EXTRA_PAIRS_V4.get(iid, []) + UI_EXTRA_PAIRS_V5.get(iid, []) + UI_EXTRA_PAIRS_V6.get(iid, []))),
            },
        }
        items.append(item)
        by_id[iid] = item
        manifest_assets.append(
            {
                "asset_ref": asset_ref,
                "item_id": iid,
                "media_type": "interactive",
                "status": "ready",
                "renderer": "UISpecimens",
                "focus_note": r.get("focus_note", "原生可交互微界面原型"),
            }
        )

    for a, b, reason, focus in all_contrast_pairs:
        if a not in by_id or b not in by_id:
            raise ValueError(f"Unknown contrast ID in pair ({a}, {b})")
        by_id[a]["relations"]["contrasts_with"].append(
            {"target_id": b, "reason": reason, "focus": focus}
        )
        by_id[b]["relations"]["contrasts_with"].append(
            {"target_id": a, "reason": reason, "focus": focus}
        )

    items_doc = {
        "gallery_id": "ui-and-interaction",
        "version": contract["version"],
        "total_items": len(items),
        "items": items,
    }
    manifest_doc = {
        "gallery_id": "ui-and-interaction",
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
        f"[BUILD UI] Generated {len(items)} items, {len(manifest_assets)} ready assets, "
        f"and {len(all_contrast_pairs)} symmetric contrast pairs ({len(all_contrast_pairs)*2} directed links) "
        f"in galleries/ui-and-interaction"
    )


if __name__ == "__main__":
    main()
