import {useEffect, useState} from "react";
import {authHeaders} from "../utils/auth.ts";

export function useGet<T>(url: string) {
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        setIsLoading(true);
        setError(null);
        setData(null);

        async function cargar() {
            try {
                const res = await fetch(url, {
                    signal: controller.signal,
                    headers: authHeaders(),
                });
                if (!res.ok) {
                    const texto = await res.text();
                    throw new Error(`HTTP ${res.status}: ${texto}`);
                }
                const json: T = await res.json();
                if (!controller.signal.aborted) setData(json);
            } catch (err) {
                if (!controller.signal.aborted)
                    setError(err instanceof Error ? err.message : "Error");
            } finally {
                if (!controller.signal.aborted) setIsLoading(false);
            }
        }

        void cargar();

        return () => controller.abort();
    }, [url]);

    return {data, isLoading, error};
}