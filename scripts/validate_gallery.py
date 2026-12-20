#!/usr/bin/env python3
"""
Deterministic multi-gallery validator & offline-bundle syncer for Domain Instance Gallery.
Validates:
  1. visual-aesthetics (V2: 8 dimensions, 136 items: 108 ready + 28 pending_raster + recipes)
  2. document-and-presentation (v2.0: 6 dimensions, 49 items: 100% ready, non-evolutionary)
  3. language-and-style (v1.0: 5 dimensions, 41 items: 100% ready dual-topic text specimens, non-evolutionary)
Syncs file:// fallback bundles when --sync-bundle is passed.
"""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def load_json(path: Path):
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def validate_module(
    module_id: str,
    expected_dims: int,
    renderer_files: list[Path],
    allow_pending: bool = False,
    allow_lineage_for_types: set[str] | None = None,
    catalog: dict | None = None,
    specimen_mode: str = "per_id_renderer",
):
    errors = []
    warnings = []
    mod_dir = ROOT / "galleries" / module_id
    contract = load_json(mod_dir / "contract.json")
    items_doc = load_json(mod_dir / "items.json")
    manifest_doc = load_json(mod_dir / "assets-manifest.json")
    recipes_path = mod_dir / "batch-raster-recipes.json"
    recipes_doc = load_json(recipes_path) if recipes_path.exists() else None

    items = items_doc.get("items", [])
    manifest_entries = manifest_doc.get("assets", [])

    # 1. Coverage checklist & ID uniqueness
    seen_ids = set()
    id_map = {}
    for item in items:
        iid = item.get("id")
        if not iid:
            errors.append(f"[{module_id}] Found item missing 'id'")
            continue
        if iid in seen_ids:
            errors.append(f"[{module_id}] Duplicate item id: {iid}")
        seen_ids.add(iid)
        id_map[iid] = item

    checklist = set(contract.get("coverage_checklist", []))
    missing_from_items = checklist - seen_ids
    extra_in_items = seen_ids - checklist
    if missing_from_items:
        errors.append(f"[{module_id}] Checklist missing items: {sorted(missing_from_items)}")
    if extra_in_items:
        errors.append(f"[{module_id}] Undeclared items: {sorted(extra_in_items)}")

    if catalog:
        cat_mod = next((m for m in catalog.get("modules", []) if m.get("id") == module_id), None)
        if not cat_mod:
            errors.append(f"[{module_id}] Missing from catalog.json")
        elif cat_mod.get("item_count") != len(items):
            errors.append(f"[{module_id}] catalog.json item_count ({cat_mod.get('item_count')}) != actual ({len(items)})")

    # 2. Dimensions, entity types, branches, facets
    valid_entity_types = set(contract.get("entity_types", {}).keys())
    valid_basis = set(contract.get("taxonomy_basis_labels", {}).keys())
    dim_map = {d["id"]: d for d in contract.get("dimensions", [])}
    facets_spec = contract.get("facets", {})

    if len(dim_map) != expected_dims:
        errors.append(f"[{module_id}] Expected {expected_dims} dimensions, found {len(dim_map)}")

    for iid, item in id_map.items():
        et = item.get("entity_type")
        dim = item.get("dimension")
        branch = item.get("branch")
        if et not in valid_entity_types:
            errors.append(f"[{module_id}] {iid}: invalid entity_type '{et}'")
        if dim not in dim_map:
            errors.append(f"[{module_id}] {iid}: invalid dimension '{dim}'")
        else:
            dim_cfg = dim_map[dim]
            if et != dim_cfg["entity_type"]:
                errors.append(f"[{module_id}] {iid}: entity_type '{et}' != '{dim_cfg['entity_type']}'")
            valid_branches = {b["id"] for b in dim_cfg.get("branches", [])}
            if branch not in valid_branches:
                errors.append(f"[{module_id}] {iid}: invalid branch '{branch}'")
        if valid_basis and item.get("taxonomy_basis") not in valid_basis:
            errors.append(f"[{module_id}] {iid}: missing or invalid taxonomy_basis")

        item_facets = item.get("facets", {})
        for fkey, fdef in facets_spec.items():
            if fkey not in item_facets:
                errors.append(f"[{module_id}] {iid}: missing facet '{fkey}'")
            elif item_facets[fkey] not in fdef["values"]:
                errors.append(f"[{module_id}] {iid}: invalid facet value '{item_facets[fkey]}' for '{fkey}'")
        extra_facets = set(item_facets.keys()) - set(facets_spec.keys())
        if extra_facets:
            errors.append(f"[{module_id}] {iid}: unknown facets {sorted(extra_facets)}")

        inv = item.get("ai_invocation", {})
        if not inv.get("prompt") or len(inv["prompt"].strip()) < 30:
            errors.append(f"[{module_id}] {iid}: missing/short ai_invocation.prompt")
        if not inv.get("negative_guardrails"):
            errors.append(f"[{module_id}] {iid}: missing ai_invocation.negative_guardrails")
        if not inv.get("parameters") or not isinstance(inv["parameters"], dict):
            errors.append(f"[{module_id}] {iid}: missing/invalid ai_invocation.parameters")
        if not item.get("distinguishing_features") or len(item["distinguishing_features"]) < 3:
            errors.append(f"[{module_id}] {iid}: needs >=3 distinguishing_features")

    # 3. Relations
    lineage_types = allow_lineage_for_types or set()
    for iid, item in id_map.items():
        rels = item.get("relations", {})
        contrasts = rels.get("contrasts_with", [])
        if not contrasts:
            errors.append(f"[{module_id}] {iid}: missing contrasts_with")
        for c in contrasts:
            tid = c.get("target_id")
            if tid == iid:
                errors.append(f"[{module_id}] {iid}: self-contrast forbidden")
            elif tid not in id_map:
                errors.append(f"[{module_id}] {iid}: dangling contrasts_with '{tid}'")
            else:
                if not c.get("reason") or not c.get("focus"):
                    errors.append(f"[{module_id}] {iid}->{tid}: contrasts_with needs reason & focus")
                peer_targets = {x.get("target_id") for x in id_map[tid].get("relations", {}).get("contrasts_with", [])}
                if iid not in peer_targets:
                    errors.append(f"[{module_id}] Asymmetric contrasts_with: {iid} -> {tid}")

        evolves = rels.get("evolves_from", [])
        influences = rels.get("influences", [])
        if item.get("entity_type") not in lineage_types and (evolves or influences):
            errors.append(f"[{module_id}] {iid}: entity_type '{item.get('entity_type')}' must not use evolves_from/influences")
        for src in evolves:
            if src not in id_map or iid not in id_map[src].get("relations", {}).get("influences", []):
                errors.append(f"[{module_id}] Asymmetric/dangling evolves_from: {iid} -> {src}")
        for dst in influences:
            if dst not in id_map or iid not in id_map[dst].get("relations", {}).get("evolves_from", []):
                errors.append(f"[{module_id}] Asymmetric/dangling influences: {iid} -> {dst}")

        for pid in rels.get("pairs_with", []):
            if pid == iid or pid not in id_map:
                errors.append(f"[{module_id}] {iid}: invalid pairs_with '{pid}'")

    # 4. Asset manifest
    manifest_by_ref = {}
    for entry in manifest_entries:
        ref = entry.get("asset_ref")
        if ref in manifest_by_ref:
            errors.append(f"[{module_id}] Duplicate asset_ref: {ref}")
        manifest_by_ref[ref] = entry

    item_refs = set()
    ready_refs = set()
    pending_ids = set()
    valid_statuses = {"ready", "pending_raster"} if allow_pending else {"ready"}

    for iid, item in id_map.items():
        ref = item.get("asset_ref")
        item_refs.add(ref)
        if ref not in manifest_by_ref:
            errors.append(f"[{module_id}] {iid}: missing manifest entry '{ref}'")
        else:
            m = manifest_by_ref[ref]
            if m.get("item_id") != iid:
                errors.append(f"[{module_id}] Manifest mismatch: {ref} -> {m.get('item_id')}")
            st = m.get("status")
            if st not in valid_statuses:
                errors.append(f"[{module_id}] {ref}: invalid status '{st}'")
            elif st == "ready":
                ready_refs.add(ref)
            else:
                pending_ids.add(iid)

    orphans = set(manifest_by_ref.keys()) - item_refs
    if orphans:
        errors.append(f"[{module_id}] Orphan manifest assets: {sorted(orphans)}")

    if pending_ids and contract.get("delivery_status") == "complete":
        errors.append(f"[{module_id}] delivery_status='complete' conflicts with pending_raster items")

    # 5. Recipes check (when pending exist)
    if pending_ids:
        recipes_list = (recipes_doc or {}).get("recipes", [])
        recipe_ids = {r.get("item_id") for r in recipes_list}
        missing_recipes = pending_ids - recipe_ids
        if missing_recipes:
            errors.append(f"[{module_id}] batch-raster-recipes.json missing: {sorted(missing_recipes)}")

    # 6. Renderer / specimen verification
    combined_js = "\n".join(p.read_text(encoding="utf-8") for p in renderer_files if p.exists())
    if specimen_mode == "embedded_text":
        if not combined_js:
            errors.append(f"[{module_id}] Missing text specimen renderer file")
        mark_re = re.compile(r"\[\[[^|\[\]]+\|[^\[\]]+\]\]")
        required_topics = list((contract.get("anchor_topics") or {}).keys()) or ["workplace", "product"]
        for iid, item in id_map.items():
            specs = item.get("specimens") or {}
            for tkey in required_topics:
                txt = (specs.get(tkey) or "").strip()
                if len(txt) < 40:
                    errors.append(f"[{module_id}] {iid}: specimen '{tkey}' missing or too short")
                elif not mark_re.search(txt):
                    errors.append(f"[{module_id}] {iid}: specimen '{tkey}' missing [[tag|phrase]] annotation")
    elif combined_js:
        still_missing = []
        for ref in sorted(ready_refs):
            m = manifest_by_ref.get(ref) or {}
            if m.get("medium") == "raster_image":
                rf = m.get("raster_file") or ""
                if not rf or not (ROOT / rf).exists() or (ROOT / rf).stat().st_size <= 0:
                    errors.append(f"[{module_id}] {ref}: missing or empty raster_file '{rf}'")
                continue
            iid = ref.replace("specimen-", "", 1)
            if (
                f"'{ref}'" not in combined_js
                and f'"{ref}"' not in combined_js
                and f"'{iid}'" not in combined_js
                and f'"{iid}"' not in combined_js
            ):
                still_missing.append(ref)
        if still_missing:
            errors.append(f"[{module_id}] Missing renderers ({len(still_missing)}): {still_missing[:6]}")

    stats = {
        "module_id": module_id,
        "dimensions": len(dim_map),
        "total": len(items),
        "ready": len(ready_refs),
        "pending_raster": len(pending_ids),
    }
    return errors, warnings, stats, contract, items_doc, manifest_doc, recipes_doc


def write_bundle(path: Path, var_name: str, payload: dict, comment: str, pretty: bool = False):
    dump = json.dumps(payload, ensure_ascii=False, indent=2) if pretty else json.dumps(payload, ensure_ascii=False)
    path.write_text(f"// {comment}\nwindow.{var_name} = {dump};\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--sync-bundle", action="store_true", help="Regenerate file:// fallback JS bundles")
    args = parser.parse_args()

    catalog = load_json(ROOT / "galleries" / "catalog.json")
    all_errors = []
    all_warnings = []

    va_res = validate_module(
        "visual-aesthetics",
        expected_dims=8,
        renderer_files=[ROOT / "assets" / "js" / "specimens.js", ROOT / "assets" / "js" / "specimens-ext.js"],
        allow_pending=True,
        allow_lineage_for_types={"visual_style"},
        catalog=catalog,
    )
    dp_res = validate_module(
        "document-and-presentation",
        expected_dims=6,
        renderer_files=[ROOT / "assets" / "js" / "dp-specimens.js"],
        allow_pending=False,
        allow_lineage_for_types=set(),
        catalog=catalog,
    )
    ls_res = validate_module(
        "language-and-style",
        expected_dims=5,
        renderer_files=[ROOT / "assets" / "js" / "ls-specimens.js"],
        allow_pending=False,
        allow_lineage_for_types=set(),
        catalog=catalog,
        specimen_mode="embedded_text",
    )
    vid_res = validate_module(
        "video-and-animation",
        expected_dims=5,
        renderer_files=[ROOT / "assets" / "js" / "vid-specimens.js"],
        allow_pending=False,
        allow_lineage_for_types=set(),
        catalog=catalog,
    )
    ui_res = validate_module(
        "ui-and-interaction",
        expected_dims=10,
        renderer_files=[ROOT / "assets" / "js" / "ui-specimens.js"],
        allow_pending=False,
        allow_lineage_for_types=set(),
        catalog=catalog,
    )
    viz_res = validate_module(
        "information-visualization",
        expected_dims=5,
        renderer_files=[ROOT / "assets" / "js" / "viz-specimens.js"],
        allow_pending=False,
        allow_lineage_for_types=set(),
        catalog=catalog,
    )
    dpf_res = validate_module(
        "digital-product-forms",
        expected_dims=5,
        renderer_files=[ROOT / "assets" / "js" / "dpf-specimens.js"],
        allow_pending=False,
        allow_lineage_for_types=set(),
        catalog=catalog,
    )
    biz_res = validate_module(
        "business-and-growth",
        expected_dims=5,
        renderer_files=[ROOT / "assets" / "js" / "biz-specimens.js"],
        allow_pending=False,
        allow_lineage_for_types=set(),
        catalog=catalog,
    )
    exp_res = validate_module(
        "experimentation-and-evidence",
        expected_dims=5,
        renderer_files=[ROOT / "assets" / "js" / "exp-specimens.js"],
        allow_pending=False,
        allow_lineage_for_types=set(),
        catalog=catalog,
    )
    spa_res = validate_module(
        "spatial-and-lighting",
        expected_dims=5,
        renderer_files=[ROOT / "assets" / "js" / "spa-specimens.js"],
        allow_pending=False,
        allow_lineage_for_types=set(),
        catalog=catalog,
    )
    sys_res = validate_module(
        "system-and-architecture",
        expected_dims=5,
        renderer_files=[ROOT / "assets" / "js" / "sys-specimens.js"],
        allow_pending=False,
        allow_lineage_for_types=set(),
        catalog=catalog,
    )
    col_res = validate_module(
        "collaboration-and-rituals",
        expected_dims=5,
        renderer_files=[ROOT / "assets" / "js" / "col-specimens.js"],
        allow_pending=False,
        allow_lineage_for_types=set(),
        catalog=catalog,
    )

    all_results = (va_res, dp_res, ls_res, vid_res, ui_res, viz_res, dpf_res, biz_res, exp_res, spa_res, sys_res, col_res)
    for res in all_results:
        all_errors.extend(res[0])
        all_warnings.extend(res[1])

    for w in all_warnings:
        print(f"[WARN] {w}")
    if all_errors:
        print(f"[FAIL] {len(all_errors)} validation error(s):")
        for e in all_errors:
            print(f"  - {e}")
        sys.exit(1)

    if args.sync_bundle:
        write_bundle(
            ROOT / "galleries" / "catalog-bundle.js",
            "__CATALOG_DATA__",
            catalog,
            "Auto-generated from galleries/catalog.json for file:// fallback",
            pretty=True,
        )
        write_bundle(
            ROOT / "galleries" / "visual-aesthetics" / "data-bundle.js",
            "__VA_GALLERY_DATA__",
            {"contract": va_res[3], "items": va_res[4], "manifest": va_res[5], "recipes": va_res[6]},
            "Auto-generated from galleries/visual-aesthetics/*.json for file:// fallback",
        )
        write_bundle(
            ROOT / "galleries" / "document-and-presentation" / "data-bundle.js",
            "__DP_GALLERY_DATA__",
            {"contract": dp_res[3], "items": dp_res[4], "manifest": dp_res[5]},
            "Auto-generated from galleries/document-and-presentation/*.json for file:// fallback",
        )
        write_bundle(
            ROOT / "galleries" / "language-and-style" / "data-bundle.js",
            "__LS_GALLERY_DATA__",
            {"contract": ls_res[3], "items": ls_res[4], "manifest": ls_res[5]},
            "Auto-generated from galleries/language-and-style/*.json for file:// fallback",
        )
        write_bundle(
            ROOT / "galleries" / "video-and-animation" / "data-bundle.js",
            "__VID_GALLERY_DATA__",
            {"contract": vid_res[3], "items": vid_res[4], "manifest": vid_res[5]},
            "Auto-generated from galleries/video-and-animation/*.json for file:// fallback",
        )
        write_bundle(
            ROOT / "galleries" / "ui-and-interaction" / "data-bundle.js",
            "__UI_GALLERY_DATA__",
            {"contract": ui_res[3], "items": ui_res[4], "manifest": ui_res[5]},
            "Auto-generated from galleries/ui-and-interaction/*.json for file:// fallback",
        )
        write_bundle(
            ROOT / "galleries" / "information-visualization" / "data-bundle.js",
            "__VIZ_GALLERY_DATA__",
            {"contract": viz_res[3], "items": viz_res[4], "manifest": viz_res[5]},
            "Auto-generated from galleries/information-visualization/*.json for file:// fallback",
        )
        write_bundle(
            ROOT / "galleries" / "digital-product-forms" / "data-bundle.js",
            "__DPF_GALLERY_DATA__",
            {"contract": dpf_res[3], "items": dpf_res[4], "manifest": dpf_res[5]},
            "Auto-generated from galleries/digital-product-forms/*.json for file:// fallback",
        )
        write_bundle(
            ROOT / "galleries" / "business-and-growth" / "data-bundle.js",
            "__BIZ_GALLERY_DATA__",
            {"contract": biz_res[3], "items": biz_res[4], "manifest": biz_res[5]},
            "Auto-generated from galleries/business-and-growth/*.json for file:// fallback",
        )
        write_bundle(
            ROOT / "galleries" / "experimentation-and-evidence" / "data-bundle.js",
            "__EXP_GALLERY_DATA__",
            {"contract": exp_res[3], "items": exp_res[4], "manifest": exp_res[5]},
            "Auto-generated from galleries/experimentation-and-evidence/*.json for file:// fallback",
        )
        write_bundle(
            ROOT / "galleries" / "spatial-and-lighting" / "data-bundle.js",
            "__SPA_GALLERY_DATA__",
            {"contract": spa_res[3], "items": spa_res[4], "manifest": spa_res[5]},
            "Auto-generated from galleries/spatial-and-lighting/*.json for file:// fallback",
        )
        write_bundle(
            ROOT / "galleries" / "system-and-architecture" / "data-bundle.js",
            "__SYS_GALLERY_DATA__",
            {"contract": sys_res[3], "items": sys_res[4], "manifest": sys_res[5]},
            "Auto-generated from galleries/system-and-architecture/*.json for file:// fallback",
        )
        write_bundle(
            ROOT / "galleries" / "collaboration-and-rituals" / "data-bundle.js",
            "__COL_GALLERY_DATA__",
            {"contract": col_res[3], "items": col_res[4], "manifest": col_res[5]},
            "Auto-generated from galleries/collaboration-and-rituals/*.json for file:// fallback",
        )
        print("[SYNC] Updated catalog-bundle.js and 12 active module data-bundle.js files")

    for res in all_results:
        st = res[2]
        pct = (st["ready"] / st["total"] * 100.0) if st["total"] else 0.0
        print(
            f"[PASS] {st['module_id']}: {st['dimensions']} dimensions, "
            f"{st['total']} items ({st['ready']} ready = {pct:.1f}%, {st['pending_raster']} pending_raster), "
            f"0 dangling refs, 100% symmetric relations."
        )
    print(f"[NOTE] {biz_res[3]['validation_boundary']}")


if __name__ == "__main__":
    main()
