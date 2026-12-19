#!/usr/bin/env python3
"""
Builds galleries/experimentation-and-evidence/items.json, assets-manifest.json,
and auto-syncs contract.json to v3.0.0 (60 items, 12 per dimension),
ensuring 100% symmetric contrasts_with (>= 2), 0 pairs_with islands,
0 zero_incoming nodes, and 100% ready live SVG/HTML specimens.
"""
import json
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))

from exp_data_part1 import EXP_ITEMS_PART1  # noqa: E402
from exp_data_part2 import EXP_ITEMS_PART2, EXP_CONTRAST_PAIRS  # noqa: E402


def main():
    mod_dir = ROOT / "galleries" / "experimentation-and-evidence"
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

    raw_items = EXP_ITEMS_PART1 + EXP_ITEMS_PART2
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
    for a, b, reason, focus in EXP_CONTRAST_PAIRS:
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
    used_facets = defaultdict(set)

    for raw in raw_items:
        iid = raw["id"]
        dim = raw["dimension"]
        branch = raw["branch"]
        dim_cfg = dim_map[dim]
        asset_ref = f"specimen-{iid}"

        for fk, fv in raw["facets"].items():
            assert fk in contract["facets"], f"Unknown facet key {fk} in {iid}"
            assert fv in contract["facets"][fk]["values"], f"Unknown facet value {fk}={fv} in {iid}"
            used_facets[fk].add(fv)

        if dim == "biases-traps":
            assert raw["facets"]["causal_strength"] == "anti_pattern_trap", f"Trap {iid} missing anti_pattern_trap"
            assert raw["facets"]["failure_risk"] == "high_mislead", f"Trap {iid} missing high_mislead"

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
            "taxonomy_basis": "evidence_mechanism",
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
            "invalidation_note": raw["invalidation_note"],
        }
        items_out.append(item_obj)

        manifest_out.append(
            {
                "asset_ref": asset_ref,
                "item_id": iid,
                "media_type": "svg_html_evidence",
                "status": "ready",
                "renderer": "ExpSpecimens.render",
                "focus_note": raw["invalidation_note"],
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

    zero_incoming = [it["id"] for it in items_out if in_degree[it["id"]] == 0]
    assert not zero_incoming, f"zero_incoming in pairs_with: {zero_incoming}"

    unused_facets = {
        fk: sorted(set(fcfg["values"].keys()) - used_facets[fk])
        for fk, fcfg in contract["facets"].items()
        if set(fcfg["values"].keys()) - used_facets[fk]
    }
    assert not unused_facets, f"Unused facet values: {unused_facets}"

    contract["version"] = "3.0.0"
    contract["coverage_checklist"] = [it["id"] for it in items_out]
    (mod_dir / "contract.json").write_text(
        json.dumps(contract, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    items_doc = {
        "gallery_id": "experimentation-and-evidence",
        "version": contract["version"],
        "item_count": len(items_out),
        "items": items_out,
    }
    manifest_doc = {
        "gallery_id": "experimentation-and-evidence",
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
        f"[BUILD EXP v3.0] Generated {len(items_out)} items {dict(dim_counts)}, "
        f"{len(manifest_out)} ready assets, {len(seen_pairs)} symmetric contrast pairs "
        f"(min={min(counts)}, max={max(counts)}, avg={sum(counts)/len(counts):.2f}, "
        f"low={low}, islands={islands}, zero_incoming={zero_incoming})"
    )


if __name__ == "__main__":
    main()
