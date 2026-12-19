#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build Module 12 (collaboration-and-rituals) v3.0 data files & verify graph invariants."""
import json
from collections import Counter
from pathlib import Path

from col_data_part1 import ITEMS_PART1
from col_data_part2 import ITEMS_PART2, CONTRAST_PAIRS

ROOT = Path(__file__).resolve().parent.parent
MOD_DIR = ROOT / "galleries" / "collaboration-and-rituals"


def main():
    items = [dict(it) for it in (ITEMS_PART1 + ITEMS_PART2)]
    id_map = {it["id"]: it for it in items}
    assert len(items) == 60, f"Expected 60 items, got {len(items)}"
    assert len(id_map) == 60, "Duplicate IDs detected"

    for it in items:
        it["asset_ref"] = f"specimen-{it['id']}"
        pairs = list(it.pop("pairs_with", []))
        it["relations"] = {
            "contrasts_with": [],
            "pairs_with": pairs,
        }

    seen_pairs = set()
    for a, b, reason, focus in CONTRAST_PAIRS:
        assert a in id_map, f"Missing contrast id: {a}"
        assert b in id_map, f"Missing contrast id: {b}"
        assert a != b, f"Self-contrast: {a}"
        key = tuple(sorted((a, b)))
        if key in seen_pairs:
            continue
        seen_pairs.add(key)
        id_map[a]["relations"]["contrasts_with"].append({"target_id": b, "reason": reason, "focus": focus})
        id_map[b]["relations"]["contrasts_with"].append({"target_id": a, "reason": reason, "focus": focus})

    dim_counts = Counter(it["dimension"] for it in items)
    c_counts = [len(it["relations"]["contrasts_with"]) for it in items]
    low = [it["id"] for it in items if len(it["relations"]["contrasts_with"]) < 2]
    islands = [it["id"] for it in items if len(it["relations"]["pairs_with"]) == 0]
    incoming = Counter()
    for it in items:
        for pid in it["relations"]["pairs_with"]:
            assert pid in id_map and pid != it["id"], f"Bad pairs_with {it['id']} -> {pid}"
            incoming[pid] += 1
    zero_in = [it["id"] for it in items if incoming[it["id"]] == 0]

    if zero_in:
        for zid in zero_in:
            peers = [c["target_id"] for c in id_map[zid]["relations"]["contrasts_with"]]
            for peer in peers:
                if zid not in id_map[peer]["relations"]["pairs_with"]:
                    id_map[peer]["relations"]["pairs_with"].append(zid)
                    incoming[zid] += 1
                    break
        zero_in = [it["id"] for it in items if incoming[it["id"]] == 0]

    print(
        f"[BUILD COL v3.0] Generated {len(items)} items {dict(dim_counts)}, "
        f"{len(items)} ready assets, {len(seen_pairs)} symmetric contrast pairs "
        f"(min={min(c_counts)}, max={max(c_counts)}, avg={sum(c_counts)/len(c_counts):.2f}, "
        f"low={low}, islands={islands}, zero_incoming={zero_in})"
    )
    assert not low, f"Items with <2 contrasts: {low}"
    assert not islands, f"Islands: {islands}"
    assert not zero_in, f"Zero incoming: {zero_in}"

    contract_path = MOD_DIR / "contract.json"
    contract = json.loads(contract_path.read_text(encoding="utf-8"))
    contract["coverage_checklist"] = [it["id"] for it in items]
    contract_path.write_text(json.dumps(contract, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    items_doc = {
        "module_id": "collaboration-and-rituals",
        "version": "3.0.0",
        "item_count": len(items),
        "items": items,
    }
    (MOD_DIR / "items.json").write_text(json.dumps(items_doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    manifest_doc = {
        "module_id": "collaboration-and-rituals",
        "version": "3.0.0",
        "assets": [
            {
                "asset_ref": it["asset_ref"],
                "item_id": it["id"],
                "medium": "interactive_svg",
                "status": "ready",
                "renderer": "assets/js/col-specimens.js",
            }
            for it in items
        ],
    }
    (MOD_DIR / "assets-manifest.json").write_text(
        json.dumps(manifest_doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )


if __name__ == "__main__":
    main()
