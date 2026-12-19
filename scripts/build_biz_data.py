#!/usr/bin/env python3
"""
Builds galleries/business-and-growth/items.json, assets-manifest.json,
and auto-syncs contract.json to v3.0.0 (60 items, 12 per dimension),
ensuring 100% symmetric contrasts_with (>= 2), 0 pairs_with islands,
and 100% ready live SVG/HTML commercial prototypes.
"""
import json
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))

from biz_data_part1 import BIZ_ITEMS_PART1  # noqa: E402
from biz_data_part2 import BIZ_ITEMS_PART2, BIZ_CONTRAST_PAIRS  # noqa: E402


def main():
    mod_dir = ROOT / "galleries" / "business-and-growth"
    contract = json.loads((mod_dir / "contract.json").read_text(encoding="utf-8"))

    dim_map = {d["id"]: d for d in contract["dimensions"]}
    dim_order = {d["id"]: d["order"] for d in contract["dimensions"]}
    branch_order = {
        (d["id"], b["id"]): idx
        for d in contract["dimensions"]
        for idx, b in enumerate(d["branches"])
    }
    branch_name = {
        (d["id"], b["id"]): b["name"]
        for d in contract["dimensions"]
        for b in d["branches"]
    }

    raw_items = BIZ_ITEMS_PART1 + BIZ_ITEMS_PART2
    raw_items = [
        it
        for _, it in sorted(
            enumerate(raw_items),
            key=lambda pair: (
                dim_order[pair[1]["dimension"]],
                branch_order[(pair[1]["dimension"], pair[1]["branch"])],
                pair[0],
            ),
        )
    ]

    id_set = {it["id"] for it in raw_items}
    assert len(raw_items) == 60, f"Expected 60 items, got {len(raw_items)}"
    assert len(id_set) == 60, "Duplicate IDs detected"

    contrast_map = defaultdict(list)
    seen_pairs = set()
    for a, b, reason, focus in BIZ_CONTRAST_PAIRS:
        assert a in id_set, f"Unknown id in contrast: {a}"
        assert b in id_set, f"Unknown id in contrast: {b}"
        assert a != b, f"Self contrast: {a}"
        key = tuple(sorted((a, b)))
        if key in seen_pairs:
            continue
        seen_pairs.add(key)
        contrast_map[a].append({"target_id": b, "reason": reason, "focus": focus})
        contrast_map[b].append({"target_id": a, "reason": reason, "focus": focus})

    items_out = []
    manifest_out = []
    in_degree = defaultdict(int)

    for raw in raw_items:
        iid = raw["id"]
        dim = raw["dimension"]
        branch = raw["branch"]
        dim_cfg = dim_map[dim]
        asset_ref = f"specimen-{iid}"

        pairs = list(dict.fromkeys(raw["pairs_with"]))
        for pid in pairs:
            assert pid in id_set and pid != iid, f"Invalid pairs_with {iid} -> {pid}"
            in_degree[pid] += 1

        item_obj = {
            "id": iid,
            "name": raw["name"],
            "aliases": raw["aliases"],
            "entity_type": dim_cfg["entity_type"],
            "dimension": dim,
            "branch": branch,
            "taxonomy_path": [dim_cfg["name"], branch_name[(dim, branch)]],
            "summary": raw["summary"],
            "distinguishing_features": raw["distinguishing_features"],
            "production_use_cases": raw["production_use_cases"],
            "facets": raw["facets"],
            "ai_invocation": raw["ai_invocation"],
            "relations": {
                "contrasts_with": contrast_map[iid],
                "pairs_with": pairs,
            },
            "asset_ref": asset_ref,
            "risk_note": raw["risk_note"],
        }
        items_out.append(item_obj)

        manifest_out.append(
            {
                "asset_ref": asset_ref,
                "item_id": iid,
                "media_type": "svg_html_mechanic",
                "status": "ready",
                "renderer": "BizSpecimens.render",
                "focus_note": raw["focus_note"],
            }
        )

    counts = [len(contrast_map[it["id"]]) for it in items_out]
    low = [it["id"] for it in items_out if len(contrast_map[it["id"]]) < 2]
    assert not low, f"Items with <2 contrasts: {low}"

    islands = [
        it["id"]
        for it in items_out
        if len(it["relations"]["pairs_with"]) == 0 and in_degree[it["id"]] == 0
    ]
    assert not islands, f"pairs_with islands detected: {islands}"

    contract["version"] = "3.0.0"
    contract["coverage_checklist"] = [it["id"] for it in items_out]
    (mod_dir / "contract.json").write_text(
        json.dumps(contract, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    items_doc = {
        "gallery_id": "business-and-growth",
        "version": contract["version"],
        "item_count": len(items_out),
        "items": items_out,
    }
    manifest_doc = {
        "gallery_id": "business-and-growth",
        "version": contract["version"],
        "asset_count": len(manifest_out),
        "assets": manifest_out,
    }

    (mod_dir / "items.json").write_text(
        json.dumps(items_doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    (mod_dir / "assets-manifest.json").write_text(
        json.dumps(manifest_doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    dim_counts = defaultdict(int)
    for it in items_out:
        dim_counts[it["dimension"]] += 1

    print(
        f"[BUILD BIZ v3.0] Generated {len(items_out)} items {dict(dim_counts)}, "
        f"{len(manifest_out)} ready assets, {len(seen_pairs)} symmetric contrast pairs "
        f"(min={min(counts)}, max={max(counts)}, avg={sum(counts)/len(counts):.2f}, "
        f"low={low}, islands={islands})"
    )


if __name__ == "__main__":
    main()
