#!/usr/bin/env python3
"""
Deterministic validator & offline-bundle syncer for Domain Instance Gallery.
Checks schema, coverage contract, controlled facets, relation symmetry,
asset manifest alignment, and specimen renderer registration.
"""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VA_DIR = ROOT / "galleries" / "visual-aesthetics"
SPECIMENS_JS = ROOT / "assets" / "js" / "specimens.js"


def load_json(path: Path):
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def sync_bundles(catalog, contract, items_doc, manifest_doc):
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

    items = items_doc.get("items", [])
    manifest_entries = manifest_doc.get("assets", [])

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

    # 2. Dimensions, entity types, branches, controlled facets
    valid_entity_types = set(contract.get("entity_types", {}).keys())
    dim_map = {d["id"]: d for d in contract.get("dimensions", [])}
    facets_spec = contract.get("facets", {})

    for iid, item in id_map.items():
        et = item.get("entity_type")
        dim = item.get("dimension")
        branch = item.get("branch")

        if et not in valid_entity_types:
            errors.append(f"{iid}: invalid entity_type '{et}'")
        if dim not in dim_map:
            errors.append(f"{iid}: invalid dimension '{dim}'")
        else:
            dim_cfg = dim_map[dim]
            if et != dim_cfg["entity_type"]:
                errors.append(f"{iid}: entity_type '{et}' does not match dimension '{dim}' expected '{dim_cfg['entity_type']}'")
            valid_branches = {b["id"] for b in dim_cfg.get("branches", [])}
            if branch not in valid_branches:
                errors.append(f"{iid}: invalid branch '{branch}' for dimension '{dim}'")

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

        # contrasts_with (required & symmetric)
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

        # evolves_from / influences (only allowed on visual_style)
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

        # pairs_with
        for pid in rels.get("pairs_with", []):
            if pid == iid:
                errors.append(f"{iid}: self pairs_with forbidden")
            elif pid not in id_map:
                errors.append(f"{iid}: dangling pairs_with '{pid}'")

    # 4. Asset manifest 1:1 alignment
    manifest_by_ref = {}
    for entry in manifest_entries:
        ref = entry.get("asset_ref")
        if ref in manifest_by_ref:
            errors.append(f"Duplicate asset_ref in manifest: {ref}")
        manifest_by_ref[ref] = entry

    item_refs = set()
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
            if m.get("status") != "ready":
                errors.append(f"Manifest asset {ref} is not ready (status={m.get('status')})")

    orphan_assets = set(manifest_by_ref.keys()) - item_refs
    if orphan_assets:
        errors.append(f"Orphan assets in manifest: {sorted(orphan_assets)}")

    # 5. Check specimens.js renderer coverage (if file exists)
    if SPECIMENS_JS.exists():
        js_text = SPECIMENS_JS.read_text(encoding="utf-8")
        missing_renderers = [ref for ref in sorted(item_refs) if f"'{ref}'" not in js_text and f'"{ref}"' not in js_text]
        if missing_renderers:
            errors.append(f"specimens.js missing renderer entries ({len(missing_renderers)}): {missing_renderers[:5]}")
    else:
        warnings.append("assets/js/specimens.js not created yet; skipped renderer registration check")

    return errors, warnings, catalog, contract, items_doc, manifest_doc


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--sync-bundle", action="store_true", help="Regenerate file:// fallback JS bundles")
    args = parser.parse_args()

    errors, warnings, catalog, contract, items_doc, manifest_doc = validate()
    if args.sync_bundle and not errors:
        sync_bundles(catalog, contract, items_doc, manifest_doc)

    for w in warnings:
        print(f"[WARN] {w}")
    if errors:
        print(f"[FAIL] {len(errors)} validation error(s):")
        for e in errors:
            print(f"  - {e}")
        sys.exit(1)

    print(
        f"[PASS] visual-aesthetics validated: {len(items_doc['items'])}/36 items, "
        f"{len(manifest_doc['assets'])}/36 assets aligned, 0 dangling refs, 100% symmetric relations."
    )
    print(f"[NOTE] {contract['validation_boundary']}")


if __name__ == "__main__":
    main()
