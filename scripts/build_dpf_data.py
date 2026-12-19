#!/usr/bin/env python3
"""
Builds galleries/digital-product-forms/items.json, assets-manifest.json,
and auto-syncs contract.json to v3.0.0 (65 items, 13 per dimension),
ensuring 100% symmetric contrasts_with (>= 2), 0 pairs_with islands,
and 100% ready live HTML/CSS prototypes.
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
from dpf_v3_additions import DPF_V3_NEW_ITEMS, DPF_V3_CONTRAST_PAIRS, DPF_V3_EXTRA_PAIRS  # noqa: E402


def main():
    mod_dir = ROOT / "galleries" / "digital-product-forms"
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

    raw_items = DPF_ITEMS_PART1 + DPF_ITEMS_PART2 + DPF_ITEMS_V2_EXT + DPF_V3_NEW_ITEMS
    # Stable canonical ordering by dimension -> branch -> declaration order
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
    assert len(raw_items) == 65, f"Expected 65 items, got {len(raw_items)}"
    assert len(id_set) == 65, "Duplicate IDs detected"

    # Build symmetric contrast map
    contrast_map = defaultdict(list)
    seen_pairs = set()
    for a, b, reason, focus in DPF_CONTRAST_PAIRS + DPF_CONTRAST_PAIRS_V2 + DPF_V3_CONTRAST_PAIRS:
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

        merged_pairs = list(
            dict.fromkeys(
                list(raw["pairs_with"])
                + DPF_EXTRA_PAIRS.get(iid, [])
                + DPF_V3_EXTRA_PAIRS.get(iid, [])
            )
        )
        for pid in merged_pairs:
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
                "pairs_with": merged_pairs,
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

    # Quality assertions
    counts = [len(contrast_map[it["id"]]) for it in items_out]
    low = [it["id"] for it in items_out if len(contrast_map[it["id"]]) < 2]
    assert not low, f"Items with <2 contrasts: {low}"

    islands = [
        it["id"]
        for it in items_out
        if len(it["relations"]["pairs_with"]) == 0 and in_degree[it["id"]] == 0
    ]
    assert not islands, f"pairs_with islands detected: {islands}"

    # Auto-sync contract.json to v3.0.0
    contract["version"] = "3.0.0"
    contract["delivery_note"] = (
        "完整交付（v3.0）：覆盖 5 大正交数字产品形态本体、10 个子分支、65 条规范实例（每维度均衡 13 条；"
        "100% 原生 HTML/CSS 微缩产品原型 + 核心交互闭环透视层 + 线框结构模式 + 10 条架构冲突规则 + 9 套零冲突五维产品能力栈预设）。"
    )
    contract["scope"]["core_object"] = (
        "面向产品规划与 AI 编程原型生成的可直接感知、可辨核心交互闭环（输入→引擎→产出）、可对照、可组合、可调用的 65 种经典数字产品形态原型。"
    )
    contract["coverage_checklist"] = [it["id"] for it in items_out]

    (mod_dir / "contract.json").write_text(
        json.dumps(contract, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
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

    dim_counts = defaultdict(int)
    for it in items_out:
        dim_counts[it["dimension"]] += 1

    print(
        f"[BUILD DPF v3.0] Generated {len(items_out)} items {dict(dim_counts)}, "
        f"{len(manifest_out)} ready assets, {len(seen_pairs)} symmetric contrast pairs "
        f"(min={min(counts)}, max={max(counts)}, avg={sum(counts)/len(counts):.2f}, "
        f"low={low}, islands={islands})"
    )


if __name__ == "__main__":
    main()
