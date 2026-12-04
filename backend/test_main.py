import unittest
from pydantic import ValidationError

from main import (
    BhashiniTranslateRequest,
    InMemoryRateLimiter,
    TriageRequest,
    analyze_dispute_endpoint,
    app,
    health_check,
    parse_allowed_origins,
    redact_pii_endpoint,
    scrub_pii,
    translate_endpoint,
    PIIRedactRequest,
)


class BackendSecurityAndLogicTests(unittest.TestCase):
    def test_cors_rejects_wildcard_and_falls_back(self):
        origins = parse_allowed_origins("*")
        self.assertNotIn("*", origins)
        self.assertIn("https://nyayasetu.harshjha.me", origins)

        custom = parse_allowed_origins("https://example.com/, *, http://localhost:5173")
        self.assertEqual(custom, ["https://example.com", "http://localhost:5173"])

    def test_app_cors_middleware_disallows_wildcard(self):
        cors_mw = [m for m in app.user_middleware if m.cls.__name__ == "CORSMiddleware"]
        self.assertTrue(cors_mw)
        self.assertNotIn("*", cors_mw[0].kwargs.get("allow_origins", []))
        self.assertFalse(cors_mw[0].kwargs.get("allow_credentials", True))

    def test_rate_limiter_enforces_window_limit(self):
        limiter = InMemoryRateLimiter(max_requests=2, window_seconds=60)
        self.assertTrue(limiter.is_allowed("10.0.0.1"))
        self.assertTrue(limiter.is_allowed("10.0.0.1"))
        self.assertFalse(limiter.is_allowed("10.0.0.1"))
        self.assertTrue(limiter.is_allowed("10.0.0.2"))

    def test_scrub_pii_masks_all_identifiers(self):
        raw = (
            "Aadhaar 5432-8765-2109 PAN ABCPM1234F phone 9876543210 "
            "UPI rahul@okhdfcbank IFSC HDFC0001234 card 4111-2222-3333-4444 "
            "email alice@example.com A/C: 987654321098"
        )
        scrubbed = scrub_pii(raw)
        self.assertNotIn("5432-8765-2109", scrubbed)
        self.assertNotIn("ABCPM1234F", scrubbed)
        self.assertNotIn("9876543210", scrubbed)
        self.assertNotIn("4111-2222-3333-4444", scrubbed)
        self.assertIn("[AADHAAR_REDACTED:", scrubbed)
        self.assertIn("[IFSC_REDACTED: HDFC0******]", scrubbed)
        self.assertIn("[CARD_REDACTED:", scrubbed)

    def test_triage_request_rejects_oversized_query(self):
        with self.assertRaises(ValidationError):
            TriageRequest(query="x" * 6001)

    def test_endpoints_return_scrubbed_and_valid_responses(self):
        health = health_check()
        self.assertEqual(health["status"], "healthy")

        redacted = redact_pii_endpoint(PIIRedactRequest(text="Call 9876543210"))
        self.assertTrue(redacted["success"])
        self.assertNotIn("9876543210", redacted["redactedText"])

        tr = translate_endpoint(BhashiniTranslateRequest(text="Hello", sourceLang="en", targetLang="hi"))
        self.assertEqual(tr["targetLang"], "hi")

        res = analyze_dispute_endpoint(
            TriageRequest(
                query="Landlord in Bengaluru kept my deposit of 80000 and phone 9876543210",
                disputeAmount="₹80,000",
                stateOrCity="Bengaluru",
            )
        )
        self.assertTrue(res["success"])
        self.assertEqual(res["data"]["category"], "property_landlord_dispute")
        self.assertEqual(res["data"]["legalSections"][0]["section"], "Section 316")
        self.assertNotIn("9876543210", res["data"]["originalQuery"])


if __name__ == "__main__":
    unittest.main()
