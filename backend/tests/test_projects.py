import pytest

def test_create_project(client):
    response = client.post(
        "/api/projects/",
        json={
            "name": "Test Project",
            "code": "TST-001",
            "deadline": "2026-12-31T00:00:00",
            "field_configs": {"ME": ["Item 1"]}
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Test Project"
    assert data["code"] == "TST-001"

def test_get_projects(client):
    response = client.get("/api/projects/")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_get_project_analysis_empty(client):
    # Test project with ID 999 (not exists)
    response = client.get("/api/projects/999/analysis")
    assert response.status_code == 200 # Current service returns empty result rather than 404
    data = response.json()
    assert data["suppliers"] == []
