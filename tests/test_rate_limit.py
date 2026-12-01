"""Rate limiting: the shared Supabase counter (migration 003) and the in-memory fallback."""
import uuid

import pytest

from backend import app as voya


def test_keys_are_hashed_not_stored_raw():
    h = voya.rate_key_hash("someone@example.com")
    assert len(h) == 64 and "someone" not in h
    assert h == voya.rate_key_hash("someone@example.com") != voya.rate_key_hash("other@example.com")


def test_local_limiter_blocks_after_the_limit(monkeypatch):
    monkeypatch.setitem(voya._RATE, "agent", (2, 60))
    key = uuid.uuid4().hex
    voya._local_rate_limit("agent", key)
    voya._local_rate_limit("agent", key)
    with pytest.raises(voya.ApiError) as e:
        voya._local_rate_limit("agent", key)
    assert e.value.status == 429


def test_falls_back_to_memory_when_the_database_is_down(monkeypatch):
    monkeypatch.setattr(voya.app, "testing", False)
    monkeypatch.setitem(voya._RATE, "agent", (1, 60))
    monkeypatch.setattr(voya, "shared_rate_limit", lambda *a: (_ for _ in ()).throw(ConnectionError("down")))
    key = uuid.uuid4().hex
    voya.rate_limit("agent", key)          # allowed by the in-memory window
    with pytest.raises(voya.ApiError):
        voya.rate_limit("agent", key)


@pytest.mark.integration
def test_shared_counter_limits_across_instances(db, monkeypatch):
    """Two 'instances' (empty local memory each time) still share one count."""
    monkeypatch.setitem(voya._RATE, "agent", (3, 3600))   # long window: the test can't straddle a boundary
    key = "pytest:" + uuid.uuid4().hex
    try:
        waits = []
        for _ in range(4):
            voya._rate_hits.clear()          # simulate a fresh serverless instance
            waits.append(voya.shared_rate_limit("agent", key))
        assert waits[:3] == [0, 0, 0] and 1 <= waits[3] <= 3600
    finally:
        db.table("rate_limits").delete().eq("key_hash", voya.rate_key_hash(key)).execute()
