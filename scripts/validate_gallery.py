#!/usr/bin/env python3
"""
Deterministic validator & offline-bundle syncer for Domain Instance Gallery (V2).
Checks schema, 8-dimension coverage contract, taxonomy_basis, controlled facets,
relation symmetry, honest multi-media asset manifest alignment (ready vs pending_raster),
batch raster recipe coverage, and specimen renderer registration across specimens.js + specimens-ext.js.
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VA_DIR = ROOT / "galleries" / "visual-aesthetics"
SPECIMENS_JS = ROOT / "assets" / "js" / "specimens.js"
SPECIMENS_EXT_JS = ROOT / "assets" / "js" / "specimens-ext.js"


def load_json(path: Path):
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def sync_bundles(catalog, contract, items_doc, manifest_doc, recipes_doc):
    cat_js = ROOT / "galleries" / "catalog-bundle.js"
    cat_js.write_text(
        "// Auto-generated from galleries/catalog.json for file:// fallback\n"
        f"window.__CATALOG_DATA__ = {json.dumps(catalog, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )
    va_js = VA_DIR / "data-bundle.js"
    bundle = {
        "contract": contract,
        "items": items_doc,
        "manifest": manifest_doc,
        "recipes": recipes_doc,
    }
    va_js.write_text(
        "// Auto-generated from galleries/visual-aesthetics/*.json for file:// fallback\n"
        f"window.__VA_GALLERY_DATA__ = {json.dumps(bundle, ensure_ascii=False)};\n",
        encoding="utf-8",
    )
    print(f"[SYNC] Updated {cat_js.relative_to(ROOT)} and {va_js.relative_to(ROOT)}")


def validate():
    errors = []
    warnings = []

    catalog = load_json(ROOT / "galleries" / "catalog.json")
    contract = load_json(VA_DIR / "contract.json")
    items_doc = load_json(VA_DIR / "items.json")
    manifest_doc = load_json(VA_DIR / "assets-manifest.json")
    recipes_path = VA_DIR / "batch-raster-recipes.json"
    recipes_doc = load_json(recipes_path) if recipes_path.exists() else {"recipes": []}

    items = items_doc.get("items", [])
    manifest_entries = manifest_doc.get("assets", [])
    recipes_list = recipes_doc.get("recipes", [])

    # 1. Coverage checklist & ID uniqueness
    seen_ids = set()
    id_map = {}
    for item in items:
        iid = item.get("id")
        if not iid:
            errors.append("Found item missing 'id'")
            continue
        if iid in seen_ids:
            errors.append(f"Duplicate item id: {iid}")
        seen_ids.add(iid)
        id_map[iid] = item

    checklist = set(contract.get("coverage_checklist", []))
    missing_from_items = checklist - seen_ids
    extra_in_items = seen_ids - checklist
    if missing_from_items:
        errors.append(f"Coverage checklist missing items: {sorted(missing_from_items)}")
    if extra_in_items:
        errors.append(f"Items not declared in coverage checklist: {sorted(extra_in_items)}")

    # Check catalog item_count matches
    va_cat = next((m for m in catalog.get("modules", []) if m.get("id") == "visual-aesthetics"), None)
    if not va_cat:
        errors.append("catalog.json missing visual-aesthetics module")
    elif va_cat.get("item_count") != len(items):
        errors.append(f"catalog.json item_count ({va_cat.get('item_count')}) != actual items ({len(items)})")

    # 2. Dimensions, entity types, branches, taxonomy_basis, controlled facets
    valid_entity_types = set(contract.get("entity_types", {}).keys())
    valid_basis = set(contract.get("taxonomy_basis_labels", {}).keys())
    dim_map = {d["id"]: d for d in contract.get("dimensions", [])}
    facets_spec = contract.get("facets", {})

    if len(dim_map) != 8:
        errors.append(f"Expected 8 dimensions in V2 contract, found {len(dim_map)}")

    for iid, item in id_map.items():
        et = item.get("entity_type")
        dim = item.get("dimension")
        branch = item.get("branch")
        basis = item.get("taxonomy_basis")

        if et not in valid_entity_types:
            errors.append(f"{iid}: invalid entity_type '{et}'")
        if dim not in dim_map:
            errors.append(f"{iid}: invalid dimension '{dim}'")
        else:
            dim_cfg = dim_map[dim]
            if et != dim_cfg["entity_type"]:
                errors.append(f"{iid}: entity_type '{et}' != dimension '{dim}' expected '{dim_cfg['entity_type']}'")
            valid_branches = {b["id"] for b in dim_cfg.get("branches", [])}
            if branch not in valid_branches:
                errors.append(f"{iid}: invalid branch '{branch}' for dimension '{dim}'")
        if valid_basis and basis not in valid_basis:
            errors.append(f"{iid}: missing or invalid taxonomy_basis '{basis}'")

        # Controlled facets
        item_facets = item.get("facets", {})
        for fkey, fdef in facets_spec.items():
            if fkey not in item_facets:
                errors.append(f"{iid}: missing required facet '{fkey}'")
            elif item_facets[fkey] not in fdef["values"]:
                errors.append(f"{iid}: invalid facet value '{item_facets[fkey]}' for '{fkey}'")
        extra_facets = set(item_facets.keys()) - set(facets_spec.keys())
        if extra_facets:
            errors.append(f"{iid}: unknown facet keys {sorted(extra_facets)}")

        # Production-grade invocation panel
        inv = item.get("ai_invocation", {})
        if not inv.get("prompt") or len(inv["prompt"].strip()) < 30:
            errors.append(f"{iid}: missing or too-short ai_invocation.prompt")
        if not inv.get("negative_guardrails"):
            errors.append(f"{iid}: missing ai_invocation.negative_guardrails")
        if not inv.get("parameters") or not isinstance(inv["parameters"], dict):
            errors.append(f"{iid}: missing or invalid ai_invocation.parameters")
        if not item.get("distinguishing_features") or len(item["distinguishing_features"]) < 3:
            errors.append(f"{iid}: needs at least 3 distinguishing_features")

    # 3. Relations: bidirectional contrasts, scoped directed evolution, valid pairings
    for iid, item in id_map.items():
        rels = item.get("relations", {})
        contrasts = rels.get("contrasts_with", [])
        if not contrasts:
            errors.append(f"{iid}: missing contrasts_with relations")
        for c in contrasts:
            tid = c.get("target_id")
            if tid == iid:
                errors.append(f"{iid}: self-contrast forbidden")
            elif tid not in id_map:
                errors.append(f"{iid}: dangling contrasts_with target '{tid}'")
            else:
                if not c.get("reason") or not c.get("focus"):
                    errors.append(f"{iid} -> {tid}: contrasts_with must include reason and focus")
                peer_targets = {x.get("target_id") for x in id_map[tid].get("relations", {}).get("contrasts_with", [])}
                if iid not in peer_targets:
                    errors.append(f"Asymmetric contrasts_with: {iid} -> {tid} missing reverse link {tid} -> {iid}")

        evolves = rels.get("evolves_from", [])
        influences = rels.get("influences", [])
        if item.get("entity_type") != "visual_style" and (evolves or influences):
            errors.append(f"{iid}: non-style entity_type '{item.get('entity_type')}' should not use evolves_from/influences")
        for src in evolves:
            if src == iid:
                errors.append(f"{iid}: self evolves_from loop")
            elif src not in id_map:
                errors.append(f"{iid}: dangling evolves_from '{src}'")
            else:
                if iid not in id_map[src].get("relations", {}).get("influences", []):
                    errors.append(f"Asymmetric lineage: {iid} evolves_from {src}, but {src} missing influences {iid}")
        for dst in influences:
            if dst == iid:
                errors.append(f"{iid}: self influences loop")
            elif dst not in id_map:
                errors.append(f"{iid}: dangling influences '{dst}'")
            else:
                if iid not in id_map[dst].get("relations", {}).get("evolves_from", []):
                    errors.append(f"Asymmetric lineage: {iid} influences {dst}, but {dst} missing evolves_from {iid}")

        for pid in rels.get("pairs_with", []):
            if pid == iid:
                errors.append(f"{iid}: self pairs_with forbidden")
            elif pid not in id_map:
                errors.append(f"{iid}: dangling pairs_with '{pid}'")

    # 4. Asset manifest 1:1 alignment (supports honest ready + pending_raster)
    manifest_by_ref = {}
    for entry in manifest_entries:
        ref = entry.get("asset_ref")
        if ref in manifest_by_ref:
            errors.append(f"Duplicate asset_ref in manifest: {ref}")
        manifest_by_ref[ref] = entry

    item_refs = set()
    ready_refs = set()
    pending_item_ids = set()
    valid_statuses = {"ready", "pending_raster"}

    for iid, item in id_map.items():
        ref = item.get("asset_ref")
        if not ref:
            errors.append(f"{iid}: missing asset_ref")
            continue
        item_refs.add(ref)
        if ref not in manifest_by_ref:
            errors.append(f"{iid}: asset_ref '{ref}' missing from assets-manifest.json")
        else:
            m = manifest_by_ref[ref]
            if m.get("item_id") != iid:
                errors.append(f"Manifest mismatch: {ref} points to {m.get('item_id')} instead of {iid}")
            st = m.get("status")
            if st not in valid_statuses:
                errors.append(f"Manifest asset {ref} has invalid status '{st}'")
            elif st == "ready":
                ready_refs.add(ref)
            else:
                pending_item_ids.add(iid)

    orphan_assets = set(manifest_by_ref.keys()) - item_refs
    if orphan_assets:
        errors.append(f"Orphan assets in manifest: {sorted(orphan_assets)}")

    # Honest delivery status check
    if pending_item_ids and contract.get("delivery_status") == "complete":
        errors.append("Contract claims delivery_status='complete' while pending_raster assets exist")

    # 5. Batch raster recipes 1:1 coverage for all pending_raster items
    recipe_item_ids = {r.get("item_id") for r in recipes_list}
    missing_recipes = pending_item_ids - recipe_item_ids
    extra_recipes = recipe_item_ids - pending_item_ids
    if missing_recipes:
        errors.append(f"batch-raster-recipes.json missing pending items: {sorted(missing_recipes)}")
    if extra_recipes:
        warnings.append(f"batch-raster-recipes.json contains recipes for non-pending items: {sorted(extra_recipes)}")

    # 6. Check specimens.js + specimens-ext.js renderer coverage for all READY refs
    combined_js = ""
    if SPECIMENS_JS.exists():
        combined_js += SPECIMENS_JS.read_text(encoding="utf-8") + "\n"
    if SPECIMENS_EXT_JS.exists():
        combined_js += SPECIMENS_EXT_JS.read_text(encoding="utf-8") + "\n"

    if combined_js:
        missing_renderers = [
            ref for ref in sorted(ready_refs)
            if f"'{ref}'" not in combined_js and f'"{ref}"' not in combined_js
        ]
        # Note: STYLE_THEMES registers specimen-va-style-* dynamically using item id key
        still_missing = []
        for ref in missing_renderers:
            iid = ref.replace("specimen-", "", 1)
            if f"'{iid}'" not in combined_js and f'"{iid}"' not in combined_js:
                still_missing.append(ref)
        if still_missing:
            errors.append(f"Specimen renderers missing for ready items ({len(still_missing)}): {still_missing[:8]}")
    else:
        warnings.append("specimens.js / specimens-ext.js not found; skipped renderer check")

    stats = {
        "total": len(items),
        "ready": len(ready_refs),
        "pending_raster": len(pending_item_ids),
        "recipes": len(recipes_list),
        "dimensions": len(dim_map),
    }
    return errors, warnings, stats, catalog, contract, items_doc, manifest_doc, recipes_doc


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--sync-bundle", action="store_true", help="Regenerate file:// fallback JS bundles")
    args = parser.parse_args()

    errors, warnings, stats, catalog, contract, items_doc, manifest_doc, recipes_doc = validate()
    if args.sync_bundle and not errors:
        sync_bundles(catalog, contract, items_doc, manifest_doc, recipes_doc)

    for w in warnings:
        print(f"[WARN] {w}")
    if errors:
        print(f"[FAIL] {len(errors)} validation error(s):")
        for e in errors:
            print(f"  - {e}")
        sys.exit(1)

    pct = (stats["ready"] / stats["total"] * 100.0) if stats["total"] else 0.0
    print(
        f"[PASS] visual-aesthetics V2 validated: {stats['dimensions']} dimensions, "
        f"{stats['total']} items ({stats['ready']} ready = {pct:.1f}%, {stats['pending_raster']} pending_raster with {stats['recipes']} recipes), "
        f"0 dangling refs, 100% symmetric relations."
    )
    print(f"[NOTE] {contract['validation_boundary']}")


if __name__ == "__main__":
    main()
