#!/usr/bin/env python3
"""
Builds galleries/digital-product-forms/items.json and assets-manifest.json
from dpf_data_part1.py and dpf_data_part2.py, ensuring 100% symmetric contrasts_with
relations (no evolutionary lineage edges) and 100% ready live HTML/CSS prototypes.
"""
import json
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))

from dpf_data_part1 import DPF_ITEMS_PART1  # noqa: E402
from dpf_data_part2 import DPF_ITEMS_PART2, DPF_CONTRAST_PAIRS  # noqa: E402
from dpf_data_v2_ext import DPF_ITEMS_V2_EXT, DPF_CONTRAST_PAIRS_V2, DPF_EXTRA_PAIRS  # noqa: E402


def main():
    mod_dir = ROOT / "galleries" / "digital-product-forms"
    contract = json.loads((mod_dir / "contract.json").read_text(encoding="utf-8"))

    dim_map = {d["id"]: d for d in contract["dimensions"]}
    branch_name = {
        (d["id"], b["id"]): b["name"]
        for d in contract["dimensions"]
        for b in d["branches"]
    }

    raw_items = DPF_ITEMS_PART1 + DPF_ITEMS_PART2 + DPF_ITEMS_V2_EXT
    id_set = {it["id"] for it in raw_items}
    assert len(raw_items) == 60, f"Expected 60 items, got {len(raw_items)}"
    assert len(id_set) == 60, "Duplicate IDs detected"

    # Build symmetric contrast map
    contrast_map = defaultdict(list)
    seen_pairs = set()
    for a, b, reason, focus in DPF_CONTRAST_PAIRS + DPF_CONTRAST_PAIRS_V2:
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

    for raw in raw_items:
        iid = raw["id"]
        dim = raw["dimension"]
        branch = raw["branch"]
        dim_cfg = dim_map[dim]
        asset_ref = f"specimen-{iid}"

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
                "pairs_with": list(dict.fromkeys(list(raw["pairs_with"]) + DPF_EXTRA_PAIRS.get(iid, []))),
            },
            "asset_ref": asset_ref,
        }
        items_out.append(item_obj)

        manifest_out.append(
            {
                "asset_ref": asset_ref,
                "item_id": iid,
                "media_type": "html_prototype",
                "status": "ready",
                "renderer": "DPFSpecimens.render",
                "focus_note": raw["focus_note"],
            }
        )

    items_doc = {
        "gallery_id": "digital-product-forms",
        "version": contract["version"],
        "item_count": len(items_out),
        "items": items_out,
    }
    manifest_doc = {
        "gallery_id": "digital-product-forms",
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

    counts = [len(contrast_map[it["id"]]) for it in items_out]
    low = [it["id"] for it in items_out if len(contrast_map[it["id"]]) < 2]
    print(
        f"[BUILD DPF] Generated {len(items_out)} items, {len(manifest_out)} ready assets, "
        f"{len(seen_pairs)} symmetric contrast pairs (min={min(counts)}, max={max(counts)}, "
        f"avg={sum(counts)/len(counts):.2f}, low={low})"
    )


if __name__ == "__main__":
    main()
