"use client";

import { useState } from "react";
import { predictStartup } from "../../lib/api";


export default function ApiTestPage() {
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function testAPI() {
        setLoading(true);
        setError("");
        setResult(null);

        const features = {
            founders_prior_startup_experience: "none",
            technical_founder_present: "yes",
            founding_team_size_range: "solo",
            role_clarity_score: "high",
            decision_authority_defined: "yes",
            problem_validation_level: "assumed",
            market_competition_awareness: "clear_known_competitors",
            target_customer_definition_clarity: "somewhat_clear",
            value_proposition_specificity: "differentiated",
            execution_plan_detail_level: "basic_plan",
            resource_availability_level: "limited",
            timeline_realism_score: "over_optimistic",
            early_metrics_defined: "no",
        };

        try {
            const data = await predictStartup(features);
            setResult(data);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        
        <main style={{ padding: "30px" }}>
            <h1>StartupPilot API Test</h1>

            <button onClick={testAPI} disabled={loading}>
                {loading ? "Predicting..." : "Test Prediction API"}
            </button>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {result && (
                <pre style={{ marginTop: "20px", overflow: "auto" }}>
                    {JSON.stringify(result, null, 2)}
                </pre>
            )}
        </main>
    );
}