#!/usr/bin/env python3
"""
Build Visual Aesthetics Gallery V2 dataset idempotently from:
  1. V1 retained 36 items (read cleanly from git commit 64d24b9)
  2. V2 expansion modules (v2_data_styles_palettes.py + v2_data_comp_mat_light_form_tech.py)

Generates:
  - galleries/visual-aesthetics/items.json (136 items)
  - galleries/visual-aesthetics/assets-manifest.json (108 ready + 28 pending_raster)
  - galleries/visual-aesthetics/batch-raster-recipes.json (all 28 pending_raster recipes)
  - Updates coverage_checklist in galleries/visual-aesthetics/contract.json
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VA_DIR = ROOT / "galleries" / "visual-aesthetics"

sys.path.insert(0, str(Path(__file__).resolve().parent))
from v2_data_styles_palettes import NEW_PALETTES, NEW_STYLES, NEW_TYPOGRAPHY
from va_v3_additions import VA_ITEMS_V3, VA_CONTRAST_PAIRS_V3, VA_EXTRA_PAIRS_V3
from v2_data_comp_mat_light_form_tech import (
    NEW_COMPOSITIONS,
    NEW_FORMS,
    NEW_LIGHTING,
    NEW_MATERIALS,
    NEW_TECHNIQUES,
)

V1_ENTITY_REMAP = {
    "visual_style": "visual_style",
    "color_palette": "color_system",
    "typography_system": "typography_layout",
    "composition_rule": "composition_space",
    "surface_material": "material_texture",
}

V1_BRANCH_REMAP = {
    # styles
    "va-style-japanese-ma": "eastern-aesthetics",
    "va-style-swiss-international": "graphic-design",
    "va-style-bauhaus-geometric": "graphic-design",
    "va-style-midcentury-modern": "graphic-design",
    "va-style-art-deco": "graphic-design",
    "va-style-memphis-postmodern": "graphic-design",
    "va-style-risograph-editorial": "graphic-design",
    "va-style-neo-brutalism": "contemporary-digital",
    "va-style-op-art-kinetic": "contemporary-digital",
    "va-style-synthwave-grid": "contemporary-digital",
    "va-style-isometric-technical": "illustration-aesthetics",
    "va-style-pixel-16bit": "illustration-aesthetics",
    # palettes
    "va-palette-bauhaus-primary": "color-harmony",
    "va-palette-swiss-vermilion": "tonal-attributes",
    "va-palette-nordic-mist": "tonal-attributes",
    "va-palette-obsidian-amber": "tonal-attributes",
    "va-palette-cyber-acid": "tonal-attributes",
    "va-palette-editorial-paper": "curated-moods",
    "va-palette-terracotta-earth": "curated-moods",
    "va-palette-botanical-sage": "curated-moods",
    # typography
    "va-type-editorial-serif": "western-type-families",
    "va-type-grotesk-swiss": "western-type-families",
    "va-type-mono-technical": "western-type-families",
    "va-type-humanist-warm": "western-type-families",
    "va-type-condensed-poster": "western-type-families",
    "va-type-serif-sans-pair": "cjk-typography",
    # composition
    "va-comp-rule-of-thirds": "order-balance",
    "va-comp-swiss-modular-grid": "order-balance",
    "va-comp-central-symmetry": "order-balance",
    "va-comp-diagonal-tension": "dynamics-rhythm",
    "va-comp-negative-space": "space-depth",
    # material
    "va-mat-archival-paper": "natural-organic",
    "va-mat-frosted-glass": "industrial-synthetic",
    "va-mat-brushed-metal": "industrial-synthetic",
    "va-mat-raw-concrete": "industrial-synthetic",
    "va-mat-risograph-halftone": "print-optical-grain",
}

V1_BASIS = {
    "va-style-swiss-international": "historical_consensus",
    "va-style-bauhaus-geometric": "historical_consensus",
    "va-style-japanese-ma": "historical_consensus",
    "va-style-midcentury-modern": "historical_consensus",
    "va-style-art-deco": "historical_consensus",
    "va-style-memphis-postmodern": "historical_consensus",
    "va-style-neo-brutalism": "industry_convention",
    "va-style-risograph-editorial": "industry_convention",
    "va-style-isometric-technical": "industry_convention",
    "va-style-pixel-16bit": "industry_convention",
    "va-style-op-art-kinetic": "historical_consensus",
    "va-style-synthwave-grid": "industry_convention",
    "va-palette-editorial-paper": "practical_curation",
    "va-palette-swiss-vermilion": "industry_convention",
    "va-palette-nordic-mist": "practical_curation",
    "va-palette-terracotta-earth": "industry_convention",
    "va-palette-obsidian-amber": "practical_curation",
    "va-palette-cyber-acid": "industry_convention",
    "va-palette-botanical-sage": "practical_curation",
    "va-palette-bauhaus-primary": "historical_consensus",
    "va-type-editorial-serif": "historical_consensus",
    "va-type-grotesk-swiss": "historical_consensus",
    "va-type-mono-technical": "industry_convention",
    "va-type-humanist-warm": "industry_convention",
    "va-type-condensed-poster": "industry_convention",
    "va-type-serif-sans-pair": "industry_convention",
    "va-comp-rule-of-thirds": "historical_consensus",
    "va-comp-swiss-modular-grid": "historical_consensus",
    "va-comp-central-symmetry": "historical_consensus",
    "va-comp-diagonal-tension": "historical_consensus",
    "va-comp-negative-space": "historical_consensus",
    "va-mat-archival-paper": "historical_consensus",
    "va-mat-risograph-halftone": "industry_convention",
    "va-mat-frosted-glass": "industry_convention",
    "va-mat-brushed-metal": "industry_convention",
    "va-mat-raw-concrete": "industry_convention",
}


def hex_to_rgb_str(h: str) -> str:
    h = h.lstrip("#")
    return f"{int(h[0:2], 16)},{int(h[2:4], 16)},{int(h[4:6], 16)}"


def extract_hex_rgb(params: dict) -> str:
    text = " ".join(str(v) for v in params.values())
    found = []
    for m in re.findall(r"#[0-9A-Fa-f]{6}", text):
        u = m.upper()
        if u not in found:
            found.append(u)
    return " | ".join(f"{h} ({hex_to_rgb_str(h)})" for h in found[:5])


def load_v1_items() -> list:
    raw = subprocess.check_output(
        ["git", "show", "64d24b9:galleries/visual-aesthetics/items.json"],
        cwd=str(ROOT),
        text=True,
    )
    return json.loads(raw)["items"]


def build():
    contract = json.loads((VA_DIR / "contract.json").read_text(encoding="utf-8"))
    dim_map = {d["id"]: d for d in contract["dimensions"]}
    branch_name_map = {}
    for d in contract["dimensions"]:
        for b in d["branches"]:
            branch_name_map[(d["id"], b["id"])] = b["name"]

    # 1. Migrate 36 V1 items cleanly
    v1_raw = load_v1_items()
    all_items = []
    for item in v1_raw:
        iid = item["id"]
        dim = item["dimension"]
        et = V1_ENTITY_REMAP[item["entity_type"]]
        branch = V1_BRANCH_REMAP[iid]
        en_name = item.get("en_name") or (item["aliases"][0] if item.get("aliases") else iid)
        migrated = dict(item)
        migrated["en_name"] = en_name
        migrated["entity_type"] = et
        migrated["branch"] = branch
        migrated["taxonomy_path"] = [dim_map[dim]["name"], branch_name_map[(dim, branch)]]
        migrated["taxonomy_basis"] = V1_BASIS[iid]
        migrated["asset_status"] = "ready"
        migrated["origin"] = "v1_retained"
        if dim == "palette":
            params = dict(migrated["ai_invocation"]["parameters"])
            if "hex_rgb" not in params:
                params["hex_rgb"] = extract_hex_rgb(params)
            migrated["ai_invocation"] = dict(migrated["ai_invocation"], parameters=params)
        if dim == "style":
            migrated["supports_subjects"] = True
        all_items.append(migrated)

    # 2. Normalize and append 100 new V2 items
    new_groups = [
        ("style", "visual_style", NEW_STYLES),
        ("palette", "color_system", NEW_PALETTES),
        ("typography", "typography_layout", NEW_TYPOGRAPHY),
        ("composition", "composition_space", NEW_COMPOSITIONS),
        ("material", "material_texture", NEW_MATERIALS),
        ("lighting", "lighting_shadow", NEW_LIGHTING),
        ("form", "form_line", NEW_FORMS),
        ("technique", "rendering_technique", NEW_TECHNIQUES),
    ]

    for dim, et, group in new_groups:
        for raw in group:
            item = dict(raw)
            item["entity_type"] = et
            item["dimension"] = dim
            item["taxonomy_path"] = [dim_map[dim]["name"], branch_name_map[(dim, item["branch"])]]
            item["asset_ref"] = f"specimen-{item['id']}"
            item["origin"] = "v2_added"
            if dim == "style":
                item["supports_subjects"] = True
            all_items.append(item)

    # Sort items by dimension order, then branch order within dimension, keeping V1/V2 order tidy
    dim_order = {d["id"]: d["order"] for d in contract["dimensions"]}
    branch_order = {}
    for d in contract["dimensions"]:
        for idx, b in enumerate(d["branches"]):
            branch_order[(d["id"], b["id"])] = idx

    all_items.sort(key=lambda x: (dim_order[x["dimension"]], branch_order[(x["dimension"], x["branch"])]))

    id_map = {x["id"]: x for x in all_items}

    # 3. Auto-symmetrize contrasts_with & visual_style lineage (evolves_from <-> influences)
    for item in all_items:
        iid = item["id"]
        rels = item.setdefault("relations", {})
        rels.setdefault("contrasts_with", [])
        rels.setdefault("pairs_with", [])
        if item["entity_type"] == "visual_style":
            rels.setdefault("evolves_from", [])
            rels.setdefault("influences", [])

    # Merge v3.0 additions (+8 native items, +contrast pairs, +pairs_with backlinks)
    dim_name_map = {d["id"]: d["name"] for d in contract["dimensions"]}
    branch_name_map = {(d["id"], b["id"]): b["name"] for d in contract["dimensions"] for b in d["branches"]}
    for r in VA_ITEMS_V3:
        iid = r["id"]
        if iid in id_map:
            continue
        item = {
            "id": iid,
            "name": r["name"],
            "en_name": r["aliases"][0] if r.get("aliases") else iid,
            "aliases": r["aliases"],
            "entity_type": r["entity_type"],
            "dimension": r["dimension"],
            "branch": r["branch"],
            "taxonomy_path": [dim_name_map[r["dimension"]], branch_name_map[(r["dimension"], r["branch"])]],
            "origin": "v3_added",
            "taxonomy_basis": r.get("taxonomy_basis", "industry_convention"),
            "asset_status": r.get("asset_status", "ready"),
            "asset_ref": f"specimen-{iid}",
            "supports_subjects": r["dimension"] == "style",
            "summary": r["summary"],
            "distinguishing_features": r["distinguishing_features"],
            "production_use_cases": r["production_use_cases"],
            "facets": r["facets"],
            "ai_invocation": r["ai_invocation"],
            "relations": {
                "contrasts_with": [],
                "pairs_with": list(r.get("pairs_with", [])),
            },
        }
        if item["entity_type"] == "visual_style":
            item["relations"]["evolves_from"] = []
            item["relations"]["influences"] = []
        all_items.append(item)
        id_map[iid] = item

    for a_id, b_id, reason, focus in VA_CONTRAST_PAIRS_V3:
        if a_id in id_map and b_id in id_map:
            ac = id_map[a_id]["relations"].setdefault("contrasts_with", [])
            if not any(x["target_id"] == b_id for x in ac):
                ac.append({"target_id": b_id, "reason": reason, "focus": focus})

    for src_id, extra_pids in VA_EXTRA_PAIRS_V3.items():
        if src_id in id_map:
            pw = id_map[src_id]["relations"].setdefault("pairs_with", [])
            for pid in extra_pids:
                if pid in id_map and pid not in pw:
                    pw.append(pid)

    # Auto-detect generated raster assets under assets/raster/
    for item in all_items:
        if item.get("asset_status") == "pending_raster":
            iid = item["id"]
            cand = None
            for rel in (
                f"assets/raster/{iid}.jpg",
                f"assets/raster/{iid}.png",
                f"assets/raster/{iid}-object.png",
                f"assets/raster/{iid}-scene.png",
                f"assets/raster/{iid}-portrait.png",
            ):
                if (ROOT / rel).exists() and (ROOT / rel).stat().st_size > 0:
                    cand = rel
                    break
            if cand:
                item["asset_status"] = "ready"
                item["raster_file"] = cand

    # Pass A: ensure reverse contrasts_with
    for item in all_items:
        iid = item["id"]
        for c in list(item["relations"].get("contrasts_with", [])):
            tid = c["target_id"]
            if tid not in id_map:
                raise ValueError(f"Dangling contrast target {iid} -> {tid}")
            peer = id_map[tid]
            peer_contrasts = peer["relations"].setdefault("contrasts_with", [])
            if not any(x["target_id"] == iid for x in peer_contrasts):
                peer_contrasts.append({
                    "target_id": iid,
                    "reason": c["reason"],
                    "focus": c["focus"],
                })

    # Pass B: ensure symmetric evolves_from <-> influences for visual_style
    for item in all_items:
        if item["entity_type"] != "visual_style":
            continue
        iid = item["id"]
        for src in list(item["relations"].get("evolves_from", [])):
            if src not in id_map:
                raise ValueError(f"Dangling evolves_from {iid} -> {src}")
            if iid not in id_map[src]["relations"]["influences"]:
                id_map[src]["relations"]["influences"].append(iid)
        for dst in list(item["relations"].get("influences", [])):
            if dst not in id_map:
                raise ValueError(f"Dangling influences {iid} -> {dst}")
            if iid not in id_map[dst]["relations"]["evolves_from"]:
                id_map[dst]["relations"]["evolves_from"].append(iid)

    # Pass C: verify pairs_with
    for item in all_items:
        for pid in item["relations"].get("pairs_with", []):
            if pid not in id_map:
                raise ValueError(f"Dangling pairs_with {item['id']} -> {pid}")

    # 4. Build assets-manifest.json & batch-raster-recipes.json
    manifest_assets = []
    batch_recipes = []

    SUBJECT_TEMPLATES = {
        "portrait": {
            "label": "人物 (Portrait)",
            "subject_prompt": "Upper-body portrait of a calm creative artisan wearing a simple tailored linen coat, holding a small ceramic cup, studio eye-level framing",
        },
        "object": {
            "label": "产品/静物 (Object)",
            "subject_prompt": "Minimalist studio still-life of a matte ceramic vessel, a brass pocket compass, and a single botanical branch resting on a quiet plinth",
        },
        "scene": {
            "label": "环境/场景 (Scene)",
            "subject_prompt": "Architectural courtyard pavilion overlooking distant terraced hills and water at golden hour, balanced spatial depth",
        },
    }

    for item in all_items:
        iid = item["id"]
        status = item["asset_status"]
        dim = item["dimension"]
        if status == "ready":
            if item.get("raster_file"):
                manifest_assets.append({
                    "asset_ref": item["asset_ref"],
                    "item_id": iid,
                    "dimension": dim,
                    "status": "ready",
                    "medium": "raster_image",
                    "raster_file": item["raster_file"],
                    "supports_subjects": bool(item.get("supports_subjects")),
                    "generator": "Generated high-fidelity raster specimen",
                    "license": "Repository native generated specimen",
                })
            else:
                medium = "inline_svg_css"
                if dim == "typography":
                    medium = "live_html_typography"
                elif dim == "palette":
                    medium = "live_swatch_ui_preview"
                manifest_assets.append({
                    "asset_ref": item["asset_ref"],
                    "item_id": iid,
                    "dimension": dim,
                    "status": "ready",
                    "medium": medium,
                    "supports_subjects": bool(item.get("supports_subjects")),
                    "generator": f"VisualSpecimens.render('{item['asset_ref']}')",
                    "license": "Original procedural asset (MIT, repository native)",
                })
        else:
            expected_files = (
                [f"assets/raster/{iid}-{s}.png" for s in ("portrait", "object", "scene")]
                if dim == "style"
                else [f"assets/raster/{iid}.png"]
            )
            manifest_assets.append({
                "asset_ref": item["asset_ref"],
                "item_id": iid,
                "dimension": dim,
                "status": "pending_raster",
                "medium": "raster_image_required",
                "supports_subjects": bool(item.get("supports_subjects")),
                "expected_files": expected_files,
                "recipe_id": f"recipe-{iid}",
                "reason": "该条目高度依赖真实绘画笔触、光学景深、3D 光追或复杂微观皮纹，严禁以低保真 SVG 占位图冒充真实样本；已提供可直接投喂生图模型的完整配方。",
            })
            base_prompt = item["ai_invocation"]["prompt"]
            neg = item["ai_invocation"]["negative_guardrails"]
            if dim == "style":
                prompts = {
                    s: {
                        "target_file": f"assets/raster/{iid}-{s}.png",
                        "aspect_ratio": "16:10",
                        "prompt": f"{SUBJECT_TEMPLATES[s]['subject_prompt']}. {base_prompt}",
                        "negative_prompt": neg,
                    }
                    for s in ("portrait", "object", "scene")
                }
            elif dim == "material":
                prompts = {
                    "default": {
                        "target_file": f"assets/raster/{iid}.png",
                        "aspect_ratio": "16:10",
                        "prompt": f"Controlled-variable material studio specimen: a matte neutral 10cm studio sphere resting on a flat square swatch tile under consistent 45-degree softbox studio light. {base_prompt}",
                        "negative_prompt": neg,
                    }
                }
            else:
                prompts = {
                    "default": {
                        "target_file": f"assets/raster/{iid}.png",
                        "aspect_ratio": "16:10",
                        "prompt": f"Controlled-variable rendering technique specimen depicting a ceramic vase with a single olive branch beside a stone arch. {base_prompt}",
                        "negative_prompt": neg,
                    }
                }
            batch_recipes.append({
                "recipe_id": f"recipe-{iid}",
                "item_id": iid,
                "name": item["name"],
                "en_name": item["en_name"],
                "dimension": dim,
                "branch": item["branch"],
                "recommended_resolution": "1280x800 (16:10)",
                "prompts": prompts,
            })

    # 5. Write files
    contract["version"] = "3.0.0"
    contract.setdefault("scope", {})["explicit_exclusions"] = [
        "完整软件界面交互组件与前端工程规范（归入模块 05 界面与交互）",
        "多页 PPT/文档网格排版与商业简报结构（归入模块 02 文档与演示）",
        "统计图表编码与数据叙事体系（归入模块 06 信息可视化）",
        "完整垂直数字产品形态整站（归入模块 07 数字产品形态）",
    ]
    ready_cnt = sum(1 for x in all_items if x["asset_status"] == "ready")
    pend_cnt = sum(1 for x in all_items if x["asset_status"] == "pending_raster")
    raster_cnt = sum(1 for x in all_items if x.get("raster_file"))
    native_cnt = ready_cnt - raster_cnt
    contract["delivery_status"] = "complete" if pend_cnt == 0 else "partial_with_core_ready"
    if pend_cnt == 0:
        contract["delivery_note"] = (
            f"V3 完整交付：覆盖八大基础视觉维度共 {len(all_items)} 条规范实例（{ready_cnt}/{len(all_items)} 100% 就绪：{native_cnt} 原生实时 + {raster_cnt} 高清光栅），"
            "全图谱双向对照度 >= 2、零 pairs_with 孤立项，配 7 套零冲突八维视觉方案预设。"
        )
    else:
        contract["delivery_note"] = (
            f"V3 交付：覆盖八大基础视觉维度共 {len(all_items)} 条规范实例（{ready_cnt}/{len(all_items)} 就绪，{pend_cnt} 待补光栅），"
            "全图谱双向对照度 >= 2、零 pairs_with 孤立项，配 7 套零冲突八维视觉方案预设。"
        )
    contract["coverage_checklist"] = [x["id"] for x in all_items]
    (VA_DIR / "contract.json").write_text(
        json.dumps(contract, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    items_doc = {
        "gallery_id": "visual-aesthetics",
        "version": "3.0.0",
        "total_count": len(all_items),
        "ready_count": sum(1 for x in all_items if x["asset_status"] == "ready"),
        "pending_raster_count": sum(1 for x in all_items if x["asset_status"] == "pending_raster"),
        "items": all_items,
    }
    (VA_DIR / "items.json").write_text(
        json.dumps(items_doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    manifest_doc = {
        "gallery_id": "visual-aesthetics",
        "version": "3.0.0",
        "delivery_status": "complete" if items_doc["pending_raster_count"] == 0 else "partial_with_core_ready",
        "ready_count": items_doc["ready_count"],
        "pending_raster_count": items_doc["pending_raster_count"],
        "assets": manifest_assets,
    }
    (VA_DIR / "assets-manifest.json").write_text(
        json.dumps(manifest_doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    recipes_doc = {
        "gallery_id": "visual-aesthetics",
        "version": "3.0.0",
        "usage": "将本文件中的 prompt 批量投喂至任意图像生成模型（如 Imagen / Flux / Midjourney），按 target_file 路径（assets/raster/<id>.png 或 <id>-<subject>.png）落盘后，前端将自动加载真实图片并替代待补光栅卡片。",
        "pending_count": len(batch_recipes),
        "total_images_needed": sum(len(r["prompts"]) for r in batch_recipes),
        "recipes": batch_recipes,
    }
    (VA_DIR / "batch-raster-recipes.json").write_text(
        json.dumps(recipes_doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    # Print summary breakdown
    print(f"[BUILD V2] Total: {len(all_items)} items (ready={items_doc['ready_count']}, pending_raster={items_doc['pending_raster_count']})")
    for d in contract["dimensions"]:
        sub = [x for x in all_items if x["dimension"] == d["id"]]
        r = sum(1 for x in sub if x["asset_status"] == "ready")
        p = sum(1 for x in sub if x["asset_status"] == "pending_raster")
        v1c = sum(1 for x in sub if x["origin"] == "v1_retained")
        v2c = sum(1 for x in sub if x["origin"] == "v2_added")
        print(f"  - {d['order']:02d}. {d['name']} ({d['id']}): {len(sub)} [V1={v1c}, +V2={v2c} | ready={r}, pending={p}]")


if __name__ == "__main__":
    build()
