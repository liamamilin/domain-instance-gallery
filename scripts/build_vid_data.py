#!/usr/bin/env python3
"""
Builds galleries/video-and-animation/items.json, assets-manifest.json,
and updates contract.json (v3.0.0) with 60 canonical cinematography, editing,
motion-physics & animation archetypes across 5 orthogonal dimensions,
auto-symmetrized bidirectional contrasts_with (>= 2 per item), verified
pairs_with links, and production AI prompts.
"""
import json
from pathlib import Path

from vid_data_part1 import VID_ITEMS_PART1
from vid_data_part2 import VID_CONTRAST_PAIRS, VID_ITEMS_PART2
from vid_v3_additions import VID_V3_CONTRAST_PAIRS, VID_V3_NEW_ITEMS

ROOT = Path(__file__).resolve().parent.parent
VID_DIR = ROOT / "galleries" / "video-and-animation"

DIM_ORDER = {
    "shot": 1,
    "camera": 2,
    "editing": 3,
    "physics": 4,
    "style": 5,
}

BRANCH_ORDER = {
    "shot-scale": 1,
    "camera-angle": 2,
    "axis-motion": 1,
    "spatial-motion": 2,
    "narrative-cuts": 1,
    "optical-transitions": 2,
    "easing-curves": 1,
    "graphic-motion": 1,
    "expressive-motion": 2,
}

DIM_META = {
    "shot": ("景别与机位视角", "shot_framing", {
        "shot-scale": "景别尺度",
        "camera-angle": "机位视角",
    }),
    "camera": ("运镜与机位运动", "camera_movement", {
        "axis-motion": "推拉摇移基础",
        "spatial-motion": "空间位移高级",
    }),
    "editing": ("剪辑语法与转场", "editing_transition", {
        "narrative-cuts": "叙事剪辑切法",
        "optical-transitions": "视觉与变速转场",
    }),
    "physics": ("运动曲线与物理缓动", "motion_physics", {
        "easing-curves": "时间缓动与物理弹性",
    }),
    "style": ("动态视觉与动画风格", "animation_style", {
        "graphic-motion": "平面与信息动效",
        "expressive-motion": "质感与空间动画",
    }),
}


def main():
    all_raw_items = list(VID_ITEMS_PART1) + list(VID_ITEMS_PART2) + list(VID_V3_NEW_ITEMS)
    all_raw_items.sort(key=lambda x: (DIM_ORDER[x["dimension"]], BRANCH_ORDER[x["branch"]]))

    built_items = []
    manifest_assets = []

    for it in all_raw_items:
        dim_name, entity_type, branch_map = DIM_META[it["dimension"]]
        branch_name = branch_map[it["branch"]]
        iid = it["id"]
        asset_ref = f"specimen-{iid}"

        built_items.append({
            "id": iid,
            "name": it["name"],
            "aliases": it["aliases"],
            "entity_type": entity_type,
            "dimension": it["dimension"],
            "branch": it["branch"],
            "taxonomy_path": [dim_name, branch_name],
            "summary": it["summary"],
            "distinguishing_features": it["distinguishing_features"],
            "production_use_cases": it["production_use_cases"],
            "facets": it["facets"],
            "asset_ref": asset_ref,
            "ai_invocation": it["ai_invocation"],
            "relations": {
                "contrasts_with": [],
                "pairs_with": it["pairs_with"],
            },
        })

        manifest_assets.append({
            "asset_ref": asset_ref,
            "item_id": iid,
            "media_type": "animated-svg-motion",
            "source_type": "code_native_specimen",
            "status": "ready",
            "renderer": f"assets/js/vid-specimens.js#{asset_ref}",
            "license": "CC0-1.0 (Original code-generated live motion specimen)",
            "focus_note": it["focus_note"],
        })

    built_map = {x["id"]: x for x in built_items}
    assert len(built_map) == len(built_items), "Duplicate item IDs detected"

    seen_pairs = set()
    for a, b, reason, focus in list(VID_CONTRAST_PAIRS) + list(VID_V3_CONTRAST_PAIRS):
        assert a in built_map and b in built_map, f"Bad contrast pair: {a}, {b}"
        pair_key = tuple(sorted((a, b)))
        if pair_key in seen_pairs:
            continue
        seen_pairs.add(pair_key)
        built_map[a]["relations"]["contrasts_with"].append({
            "target_id": b,
            "reason": reason,
            "focus": focus,
        })
        built_map[b]["relations"]["contrasts_with"].append({
            "target_id": a,
            "reason": reason,
            "focus": focus,
        })

    # Verify every item has >= 2 symmetric contrasts_with and valid pairs_with
    low_contrast = [x["id"] for x in built_items if len(x["relations"]["contrasts_with"]) < 2]
    assert not low_contrast, f"Items with <2 contrasts_with: {low_contrast}"

    for x in built_items:
        for pid in x["relations"]["pairs_with"]:
            assert pid in built_map, f"Dangling pairs_with {pid} in {x['id']}"

    VID_DIR.mkdir(parents=True, exist_ok=True)
    (VID_DIR / "items.json").write_text(
        json.dumps({"gallery_id": "video-and-animation", "version": "3.0.0", "items": built_items}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    (VID_DIR / "assets-manifest.json").write_text(
        json.dumps({"gallery_id": "video-and-animation", "version": "3.0.0", "assets": manifest_assets}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    # Sync contract.json to v3.0.0
    contract_path = VID_DIR / "contract.json"
    contract = json.loads(contract_path.read_text(encoding="utf-8"))
    contract["version"] = "3.0.0"
    contract["delivery_note"] = (
        f"完整交付（v3.0）：覆盖 5 大正交影像与动效本体、9 个子分支、{len(built_items)} 条规范实例"
        "（100% 本地实时可播放 16:9 动态样本 + 技术辅助透视层 + 倍速控制 + 全量 ≥2 双向易混对照 + 8 套零冲突五维导演分镜配方）。"
    )
    contract["coverage_checklist"] = [x["id"] for x in built_items]
    contract_path.write_text(json.dumps(contract, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    counts = [len(x["relations"]["contrasts_with"]) for x in built_items]
    print(
        f"[BUILD VID v3.0] Generated {len(built_items)} items, {len(manifest_assets)} ready assets, "
        f"{len(seen_pairs)} symmetric contrast pairs (min={min(counts)}, max={max(counts)}, avg={sum(counts)/len(counts):.2f}) "
        f"in {VID_DIR.relative_to(ROOT)}"
    )


if __name__ == "__main__":
    main()
