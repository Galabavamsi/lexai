import { useState, useEffect } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
// For prototype, we use the mock routes by default.
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true" || true;

export function useCaseOverview(caseId: string) {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const endpoint = USE_MOCK ? `/api/v1/mock/cases/${caseId}` : `/api/v1/cases/${caseId}`;
        fetch(`${API_BASE_URL}${endpoint}`)
            .then(res => res.json())
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(console.error);
    }, [caseId]);

    return { data, loading };
}

export function useAnalyzeClauses(caseId: string) {
    const [clauses, setClauses] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const analyze = async () => {
        setLoading(true);
        const endpoint = USE_MOCK ? `/api/v1/mock/cases/${caseId}/analyze` : `/api/v1/cases/${caseId}/analyze`;
        try {
            const res = await fetch(`${API_BASE_URL}${endpoint}`, { method: "POST" });
            const data = await res.json();
            setClauses(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return { clauses, loading, analyze };
}

export function useSimulation(caseId: string) {
    const [simulation, setSimulation] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const runSimulation = async () => {
        setLoading(true);
        const endpoint = USE_MOCK ? `/api/v1/mock/cases/${caseId}/simulate` : `/api/v1/cases/${caseId}/simulate`;
        try {
            const res = await fetch(`${API_BASE_URL}${endpoint}`, { method: "POST" });
            const data = await res.json();
            setSimulation(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return { simulation, loading, runSimulation };
}
