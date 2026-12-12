"""Criterion: No regression in tier price visibility.

Consultant on /portal.html sees only price columns Consultant + Umum;
facial-wash-oily-acne-110-ml shows Rp 95.000 (Consultant) and Rp 105.000 (Umum).
Visitor (no auth) only ever gets Umum prices (served from the public static
assets/js/price-umum-data.js, never from /api/prices).
"""
import httpx

API_BASE = "http://localhost:8001"
PRODUCT_ID = "facial-wash-oily-acne-110-ml"


def test_consultant_sees_only_consultant_and_umum_prices(consultant_session_token):
    resp = httpx.get(
        f"{API_BASE}/api/prices",
        headers={"Authorization": f"Bearer {consultant_session_token}"},
        timeout=30,
    )
    assert resp.status_code == 200, f"GET /api/prices -> {resp.status_code}: {resp.text[:300]}"
    body = resp.json()

    assert body["role"] == "Consultant"
    assert sorted(body["visible_prices"]) == sorted(["Consultant", "Umum"]), body["visible_prices"]

    product_prices = body["products"].get(PRODUCT_ID)
    assert product_prices is not None, f"product {PRODUCT_ID} missing from /api/prices response"
    assert set(product_prices.keys()) == {"Consultant", "Umum"}, product_prices
    assert product_prices["Consultant"] == 95000, product_prices
    assert product_prices["Umum"] == 105000, product_prices

    # No higher-tier columns (Manager/Supervisor) leak to a Consultant.
    assert "Manager" not in product_prices
    assert "Supervisor" not in product_prices


def test_prices_endpoint_rejects_unauthenticated_visitor():
    # Visitors (no token) must not be able to read the tiered price API at all;
    # the public site only ever shows them Umum via the static JSON asset.
    resp = httpx.get(f"{API_BASE}/api/prices", timeout=30)
    assert resp.status_code == 401, f"expected 401 for anonymous /api/prices, got {resp.status_code}"
