"""Build public/assets/data/demo.json for the homepage search demo.

Inputs (ShopRank repo): site/data/examples.json, the 8 hand-picked dev-split searches exported from the ShopRank API,
each with 16 judged candidates in keyword (BM25) order and ShopRank order, plus Amazon's relevance labels.

Every unique product title and the 8 queries are embedded with BAAI/bge-small-en-v1.5 and projected to 3D with PCA.
The 3D position is only a layout ("similar products sit close"); ranking is done by ShopRank, not by this projection.

Run from the ShopRank virtualenv (needs sentence-transformers):
    python scripts/make_demo_data.py <shoprank_examples.json> <out.json>
"""
import json
import sys
from pathlib import Path

import numpy as np
from sentence_transformers import SentenceTransformer

QUERY_PREFIX = "Represent this sentence for searching relevant passages: "
SCALE = 0.92  # fit the cloud inside a unit box with a small margin


def main(src: str, out: str) -> None:
    data = json.loads(Path(src).read_text(encoding="utf-8"))
    products: dict[str, dict] = {}
    queries = []
    for qi, ex in enumerate(data["examples"]):
        for p in ex["bm25"]:
            products.setdefault(p["product_id"], {"id": p["product_id"], "title": p["title"], "brand": p.get("brand") or "", "group": qi})
        queries.append({
            "q": ex["query_used"].strip(),
            **({"typed": ex["query"].strip()} if ex["query"].strip() != ex["query_used"].strip() else {}),
            "headline": ex.get("headline", ""),
            "note": ex.get("note", ""),
            "ndcg": ex["ndcg"],
            "bm25": [p["product_id"] for p in ex["bm25"]],
            "shoprank": [p["product_id"] for p in ex["shoprank"]],
            "labels": {p["product_id"]: p["label"] for p in ex["bm25"]},
        })
    ids = list(products)
    titles = [products[i]["title"] for i in ids]

    model = SentenceTransformer("BAAI/bge-small-en-v1.5", device="cpu")
    t = model.encode(titles, normalize_embeddings=True)
    q = model.encode([QUERY_PREFIX + x["q"] for x in queries], normalize_embeddings=True)
    allv = np.vstack([t, q])
    centred = allv - allv.mean(axis=0)
    _, _, vt = np.linalg.svd(centred, full_matrices=False)
    xyz = centred @ vt[:3].T
    xyz = xyz / np.abs(xyz).max(axis=0) * SCALE  # per-axis fit: a display layout, not a distance-preserving map

    for k, pid in enumerate(ids):
        products[pid]["p"] = [round(float(v), 4) for v in xyz[k]]
    for k, qd in enumerate(queries):
        qd["p"] = [round(float(v), 4) for v in xyz[len(ids) + k]]

    payload = {
        "source": "ShopRank dev-split examples (Amazon Shopping Queries Dataset, Apache-2.0)",
        "layout": "BAAI/bge-small-en-v1.5 embeddings, PCA to 3D",
        "metric": data["metric"],
        "products": [products[i] for i in ids],
        "queries": queries,
    }
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    Path(out).write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{len(ids)} products, {len(queries)} queries -> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
