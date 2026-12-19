#!/usr/bin/env python3
"""
Builds galleries/video-and-animation/items.json and assets-manifest.json
with 44 canonical cinematography, editing, motion-physics & animation archetypes
across 5 orthogonal dimensions, auto-symmetrized bidirectional contrasts_with
relations, verified pairs_with links, and production AI prompts.
"""
import json
from pathlib import Path

from vid_data_part1 import VID_ITEMS_PART1
from vid_data_part2 import VID_CONTRAST_PAIRS, VID_ITEMS_PART2

ROOT = Path(__file__).resolve().parent.parent
VID_DIR = ROOT / "galleries" / "video-and-animation"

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
    all_raw_items = list(VID_ITEMS_PART1) + list(VID_ITEMS_PART2)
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

    seen_pairs = set()
    for a, b, reason, focus in VID_CONTRAST_PAIRS:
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

    missing = [x["id"] for x in built_items if len(x["relations"]["contrasts_with"]) < 1]
    assert not missing, f"Items missing contrasts_with: {missing}"

    VID_DIR.mkdir(parents=True, exist_ok=True)
    (VID_DIR / "items.json").write_text(
        json.dumps({"gallery_id": "video-and-animation", "version": "1.0.0", "items": built_items}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    (VID_DIR / "assets-manifest.json").write_text(
        json.dumps({"gallery_id": "video-and-animation", "version": "1.0.0", "assets": manifest_assets}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(
        f"[BUILD VID] Generated {len(built_items)} items, {len(manifest_assets)} ready assets, "
        f"and {len(seen_pairs)} symmetric contrast pairs ({len(seen_pairs) * 2} directed links) "
        f"in {VID_DIR.relative_to(ROOT)}"
    )


if __name__ == "__main__":
    main()
